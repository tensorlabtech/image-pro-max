# Sample prompts

`prompts.json` holds 10 prompts people often type, each with the expected styles (one or a few that fit) and what to look for in the result.

Prompts 2 and 7 are in Vietnamese (`"language": "vi"`); the rest are in English. The skill answers, and writes the text in the image, in the user's language, so these two check that it keeps Vietnamese text and its diacritics right.

How to run them, by hand for now:

1. Open a new Claude Code (or Codex) session with the skill installed and type the `prompt` exactly.
2. See whether the AI uses the Image Pro Max skill, which style it picks, and whether it writes the metaphor sentence before rendering.
3. Run `check.py` on the resulting image (the AI has usually run it already), then open the image and look at it against `look_for`.

The only automated part so far is `tests/render-examples.sh`: it re-renders the examples and runs the checker, on GitHub at every push. There is no automatic scoring yet of style choice or image quality.
