"""Generate original adult-review audio from authored lesson text, not downloaded clips."""
import sys
import ctypes as c
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import wave

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'audio-packs'
MANIFEST = ROOT / 'lib/audio-assets/manifest.json'
NAMES = 'ay bee see dee ee eff gee aitch eye jay kay ell em en oh pee cue ar ess tee you vee double-you ex why zee'.split()
PHONES = {
    'æ':'a', 'eɪ':'eI', 'b':'b', 'k':'k', 's':'s', 'd':'d', 'e':'E', 'f':'f', 'ɡ':'g',
    'dʒ':'dZ', 'h':'h', 'ɪ':'I', 'aɪ':'aI', 'l':'l', 'm':'m', 'n':'n', 'ɒ':'0',
    'p':'p', 'kw':'kw', 'r':'r', 't':'t', 'ʌ':'V', 'v':'v', 'w':'w', 'ks':'ks',
    'j':'j', 'z':'z', 'ɑ':'A:', 'ɛ':'E', 'ɹ':'r', 'oʊ':'oU',
}


class Espeak:
    def __init__(self):
        location = Path(os.environ['ESPEAKNG_LOADER_DIR'])
        self.lib = c.CDLL(str(location / 'libespeak-ng.so'))
        self.rate = self.lib.espeak_Initialize(2, 0, os.fsencode(location), 0)
        if self.rate < 1:
            raise RuntimeError('eSpeak initialization failed')
        callback_type = c.CFUNCTYPE(c.c_int, c.POINTER(c.c_short), c.c_int, c.c_void_p)
        self.callback = callback_type(self.collect)
        self.lib.espeak_SetSynthCallback(self.callback)
        self.lib.espeak_Synth.argtypes = [c.c_void_p, c.c_size_t, c.c_uint, c.c_int, c.c_uint, c.c_uint, c.c_void_p, c.c_void_p]

    def collect(self, samples, count, _events):
        if samples and count > 0:
            self.samples.extend(c.string_at(samples, count * 2))
        return 0

    def write(self, path, text, voice, phones=False):
        self.samples = bytearray()
        if self.lib.espeak_SetVoiceByName(voice.encode()) != 0:
            raise ValueError(voice)
        self.lib.espeak_SetParameter(1, 140, 0)
        message = text.encode()
        flags = 1 | (0x100 if phones else 0)
        if self.lib.espeak_Synth(message, len(message) + 1, 0, 1, 0, flags, None, None) != 0:
            raise RuntimeError(f'Cannot synthesize {text}')
        if not self.samples or not any(self.samples):
            raise RuntimeError(f'No audio generated for {text}')
        with wave.open(str(path), 'wb') as out:
            out.setparams((1, 2, self.rate, 0, 'NONE', 'not compressed'))
            out.writeframes(self.samples)


def encode(item, temporary, espeak):
    english = item['kind'] not in {'phoneme', 'malayalam'}
    text = item['text']
    if item['kind'] == 'letter-name':
        text = NAMES[ord(text.upper()) - ord('A')]
    if english:
        (temporary / 'lesson.txt').write_text(text.replace('’', "'"), encoding='utf8')
        source = ['-f', 'lavfi', '-i', 'flite=voice=slt:textfile=lesson.txt']
    else:
        if item['kind'] == 'phoneme':
            text = '[[' + PHONES[text] + ']]'
        espeak.write(temporary / 'lesson.wav', text, item['locale'] if item['kind'] == 'phoneme' else 'ml', item['kind'] == 'phoneme')
        source = ['-i', 'lesson.wav']
    return subprocess.check_output([
        'ffmpeg', '-v', 'error', *source, '-ar', '16000', '-ac', '1', '-codec:a', 'libmp3lame',
        '-b:a', '24k', '-map_metadata', '-1', '-id3v2_version', '0', '-f', 'mp3', 'pipe:1',
    ], cwd=temporary)


def main():
    items = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', "import {audioRequirements} from './lib/audio-assets/requirements.mjs';console.log(JSON.stringify(audioRequirements))"],
        cwd=ROOT
    ))
    espeak = Espeak()
    OUTPUT.mkdir(exist_ok=True)
    append = '--append' in sys.argv
    manifest = json.loads(MANIFEST.read_text()) if append else {}
    packs = list(OUTPUT.glob('*.mp3pack'))
    if not append:
        for file in packs:
            file.unlink()
    start = max((int(file.stem) + 1 for file in packs), default=0) if append else 0
    with tempfile.TemporaryDirectory() as temp:
        temporary = Path(temp)
        pack = bytearray()
        index = start
        for item in items:
            key = item.pop('key')
            if key in manifest:
                continue
            clip_id = hashlib.sha256(key.encode()).hexdigest()[:20]
            try:
                data = encode(item, temporary, espeak)
            except (RuntimeError, KeyError):
                if item['kind'] != 'phoneme':
                    raise
                print(f'No clean isolated preview generated for {item["text"]}')
                manifest[key] = {**item, 'id': clip_id}
                continue
            if len(pack) + len(data) > 100_000 and pack:
                (OUTPUT / f'{index:02}.mp3pack').write_bytes(pack)
                index += 1
                pack.clear()
            manifest[key] = {**item, 'id': clip_id, 'pack': f'{index:02}', 'offset': len(pack), 'length': len(data)}
            pack.extend(data)
        if pack:
            (OUTPUT / f'{index:02}.mp3pack').write_bytes(pack)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + '\n')


if __name__ == '__main__':
    main()
