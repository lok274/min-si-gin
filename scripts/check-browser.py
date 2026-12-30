"""Run the complete browser suite serially. Each test starts its own loopback server."""
from pathlib import Path
from subprocess import run
import sys

HERE = Path(__file__).resolve().parent
CASES = [
    ("browser", "320"), ("browser", "390"), ("browser", "1366"), ("browser", "412"),
    ("retry", "320"), ("retry", "1366"), ("search-voice",), ("training",),
    ("catalogue-mobile",), ("interview",), ("timer",), ("classroom",), ("career",), ("planner",), ("junior",),
    ("choices",), ("route-updates",), ("path",), ("portfolio",), ("progress",), ("stage26",), ("stage27",), ("stage28",), ("stage29",), ("stage30",), ("stage31",), ("stage32",), ("stage33",), ("stage34",), ("stage35",), ("stage36",), ("stage37",), ("stage38",), ("stage38-guide",),
    ("stage38d",), ("stage38e",), ("stage38f",), ("stage39",), ("stage40",), ("stage40cde",), ("stage41",),
    ("stage42",), ("stage43",), ("stage44",), ("stage45",), ("stage46",),
]


def main():
    if not (HERE.parent / 'dist' / 'index.html').is_file():
        sys.exit("Run npm run check or npm run build first.")
    failed = []
    for name, *args in CASES:
        label = ' '.join([name, *args])
        print(f'\nRunning {label}', flush=True)
        result = run([sys.executable, str(HERE / f'{name}-tests.py'), *args], cwd=HERE.parent)
        if result.returncode:
            failed.append(label)
    if failed:
        sys.exit('Failed: ' + ', '.join(failed))
    print(f'Passed all {len(CASES)} browser runs.')


if __name__ == '__main__':
    main()
