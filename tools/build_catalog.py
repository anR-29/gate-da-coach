"""Derive the static loading index and recall sheet from the public lesson/question sources.

python -I tools/build_catalog.py [--check]. Also run by bump_version.py before release.
"""
import json
from pathlib import Path
import re
import sys

DATA = Path(__file__).resolve().parents[1] / 'data'


def build():
    skills, banks, docs, recall = {}, {}, {}, {}
    # Preserve the existing subject/skill rotation and numeric bank order.
    order = 'ps la calc py dsa db ml ai ga'.split()

    def bank_order(p):
        area, part = re.fullmatch(r'([a-z]+)(\d*)', p.stem).groups()
        return (order.index(area) if area in order else len(order), area, int(part or 1))

    for p in sorted((DATA / 'questions').glob('*.json'), key=bank_order):
        data = json.loads(p.read_text(encoding='utf-8'))
        for sid, s in data.get('skills', {}).items():
            skills[sid] = {'area': data['area'], **s}
        groups = banks[p.stem] = {}
        for q in data['questions']:
            groups.setdefault(q['skill'], []).append([q['id'], q['level'], q['marks'], q['type']])
    for p in sorted((DATA / 'theory').glob('*.md')):
        text = p.read_text(encoding='utf-8')
        title = re.search(r'^#\s+(.+)$', text, re.M)
        docs[p.stem] = {'title': title[1] if title else p.stem, 'lesson': (DATA / 'learn' / p.name).is_file()}
        section = re.search(r'^##\s*Recall\s*\n(.*?)(?=\n##\s|\Z)', text, re.M | re.S | re.I)
        if section:
            recall[p.stem] = section[1].strip()
    return {'catalog': {'skills': skills, 'banks': banks, 'docs': docs}, 'recall': recall}


if __name__ == '__main__':
    for name, data in build().items():
        path = DATA / (name + '.json')
        text = json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n'
        if not path.exists() or path.read_text(encoding='utf-8') != text:
            if '--check' in sys.argv:
                sys.exit(f'{path.name} is stale: run tools/build_catalog.py')
            path.write_text(text, encoding='utf-8', newline='\n')
            print('updated', path.name)
