with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()
    
print(f"Total lines: {len(lines)}")
print("\n=== Lines 380-450 ===")
for i, line in enumerate(lines[379:450], start=380):
    print(f"{i}: {line}", end='')
