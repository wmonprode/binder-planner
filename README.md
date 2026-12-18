# Binder Planner

Plan and sort Pokémon card binders: master sets, Pokédex order, custom binders, owned/missing tracking, prices, Japanese and Simplified Chinese cards, and print/export.

**Open it:** https://wmonprode.github.io/binder-planner/

On iPhone, open the link in Safari, tap Share, then Add to Home Screen. Your binders are saved on your own device; use Data & backup to save or load a profile file.

Card data: pokemontcg.io and TCGdex. Errors: Bulbapedia. Pokédex names and sprites: PokéAPI.

## Changing the page

After any change to `index.html`, run `python3 tools/csp.py index.html`. It updates the security policy at the top of the page; without it, browsers refuse to run the changed script and the app won't start.
