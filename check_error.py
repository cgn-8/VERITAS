with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")
print("\n=== Lines 418-425 (around the error) ===")
for i in range(417, min(425, len(lines))):
    print(f"{i+1}: {lines[i]}", end='')
