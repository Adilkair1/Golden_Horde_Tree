# Jochi's Tree

Creative final project for **ASIA 203, Empire on Horseback** (Rice University).

- **Live site:** https://adilkair1.github.io/Golden_Horde_Tree/
- **Video walkthrough:** _add link here_
- **Repository:** https://github.com/Adilkair1/Golden_Horde_Tree

## The idea

Chinggis Khan's oldest son Jochi had people doubting who his father was. His family still ruled the western steppe for centuries, and the Crimean, Kazan, Uzbek and Kazakh khans all came from it. When Batu's line died out in 1359, other sons of Jochi took over, and Timur and Babur found other ways to get Chinggis's blood. The point is that the rule "only Chinggis's family can be khan" lasted longer than the family trees that were supposed to carry it.

## How to use the site

Click anyone on the tree, or pick a name from the list, to read about him and see a rough map of the land he ruled. Click a branch in the legend to light it up. Higher up on the tree is earlier. Solid line = direct descent, dashed = some generations left out, dotted red = historians argue about it.

## Files

```
index.html        page
css/style.css     styling
js/d3.min.js      d3 v7 (bundled so the site works offline)
js/tree.js        tree, zoom, profiles, maps
data/people.js    everyone on the tree and what is written about them
data/regions.js   rough outlines of the land each ruler held
data/world.js     simplified land outline (Natural Earth, public domain)
data/sources.js   source list shown at the bottom of the page
```

To change what a person says, edit `data/people.js`. Open `index.html` in a browser to preview.
