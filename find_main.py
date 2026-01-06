with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the analysisSteps array or the main export
if 'analysisSteps' in content:
    idx = content.find('analysisSteps')
    print("Found analysisSteps at position:", idx)
    print(content[idx:idx+2000])
elif 'export default' in content:
    idx = content.find('export default')
    print("Found export default at position:", idx)
    # Print 1000 chars before and after
    print(content[max(0, idx-1000):idx+1000])
else:
    # Find where EnsembleDemo ends
    idx = content.rfind(')')
    print("Last part of file:")
    print(content[idx-500:])
