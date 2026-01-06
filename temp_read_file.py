with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()
    
# Find where EnsembleDemo ends and main component starts
start_idx = content.find('const EnsembleDemo')
end_idx = content.find('export default', start_idx)

print("=== FROM ENSEMBLE TO EXPORT ===")
print(content[start_idx:end_idx + 500])
