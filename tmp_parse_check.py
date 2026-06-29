from pathlib import Path
text = Path('pages/PurchasesPage.tsx').read_text('utf-8')
stack = []
paired = {'(':')','[':']','{':'}'}
quotes = {'"': False, "'": False, '`': False}
escape = False
for i, ch in enumerate(text):
    if escape:
        escape = False
        continue
    if ch == '\\':
        escape = True
        continue
    if ch in quotes:
        if quotes[ch]:
            quotes[ch] = False
        elif not any(quotes.values()):
            quotes[ch] = True
        continue
    if any(quotes.values()):
        continue
    if ch in paired:
        stack.append((ch, i))
    elif ch in paired.values():
        if stack and paired[stack[-1][0]] == ch:
            stack.pop()
        else:
            print('Mismatch', ch, 'at', i)
            break
else:
    print('Stack length', len(stack))
    if stack:
        print('Remaining:', stack[-10:])
    # Let's also print around the last 50 chars if unbalanced
    if stack:
        print('--- Context ---')
        for ch, idx in stack[-10:]:
            print(idx, repr(text[max(0, idx-20):idx+20]))
