# DFO Graphics Overhaul asset authorship

**BLOODBATH ([@principialnostb](https://github.com/principialnostb)) is the author and sole developer of the standalone DFO Graphics Overhaul.** The earlier engine and game retain their original upstream credits. See the [implementation history](FEATURE-AUTHORSHIP.md) for character customization, fitting, rendering and world systems. Original game material and third-party mods retain their own attribution and terms.

The links below record BLOODBATH's asset creation, art direction, adaptation or integration for DFO, as specified for each group. Git blob IDs identify exact versions of shipped files.

## Creature models

BLOODBATH's DFO creature-model and animation work was first published in [13.11.55](https://github.com/principialnostb/daggerfall-js-source/releases/tag/dfo-1311-v13.11.55). The 13.11 release commit (`eeac5c18cf05fbd52ac808e8810470144e6d2184`) records the model, clip and pose assets. The five GLBs below have the same contents in [13.12.2](https://github.com/principialnostb/daggerfall-js-source/releases/tag/dfo-0412-v13.12.2).

| Creature | Released model | Git blob ID |
| --- | --- | --- |
| Giant bat | `src/assets/giant-bat/giant-bat.glb` | `52c14619caccb1398125a642db0d44928277a2b3` |
| Imp | `src/assets/imp/imp.glb` | `49404afbc94bc73793a9ba1797471af02849e681` |
| Scorpion | `src/assets/scorpion/scorpion.glb` | `e5a56be84d0d72ed293c8ebf37132b7cbb172855` |
| Giant spider | `src/assets/spider/spider.glb` | `535d9a599c54bac24b2182c6911409ad78b35cb1` |
| Sabertooth tiger | `src/assets/tiger/tiger.glb` | `2e3bae8b04a13ddbcb72659d90e0739a6480a9c4` |

## Barbarian equipment and cloaks

| Work | BLOODBATH's contribution | Files and history |
| --- | --- | --- |
| Barbarian appearance set | Helmet, cuirass, both shoulder pieces, both bracers, breeches and boots, with fitting, textures and color variants. The earlier Barbarian variants include the trophy belt and inventory art. | [src/assets/mw/meshes](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/mw/meshes) (`barbarian_*`, `pixal_barbarian_*`), [src/assets/mw/textures](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/mw/textures), [src/assets/appearanceSets/barbarian.png](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/appearanceSets/barbarian.png), `caf63f181e`, `d83ccf9a010f2d1ae16081e956d9e6ba052b82cb` |
| Pixal wolf cloak | Base, brown and black in-game meshes and matching hide and fur-clump textures. | [src/assets/mw/meshes](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/mw/meshes) (`pixal_wolf_cloak*`), [src/assets/mw/textures](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/mw/textures) (`pixal_wolf_hide*`, `pixal_wolf_clumps*`), `caf63f181e` |
| Fitted wolf mantle | Mantle geometry, fur groom and undercoat, winter coat material, inventory presentation, contact with equipped armor and cloth motion. The fur-card source note records the generated texture and its processing. | [src/assets/mw/source](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/mw/source) (`wolf_mantle_*`, `wolf_winter_coat.png`, `wolf_fur_card.md`), `fd3301fb51` |
| Cloth cloaks and capes | DFO fit, collision, dye and animation work, including how cloaks sit over clothing, armor and stowed equipment. The source cloak and imported cape assets follow their own provenance. | [Cloaks documentation](https://github.com/principialnostb/dfo-graphics-overhaul/blob/13.11-Dev/bible/04-Characters/Cloaks.md), `f5878af09b`, `7d9e414a26` |
| Better Axes poses | Artist-authored two-handed guard, running grip and pose studio for DFO. The underlying axe assets retain their source attribution. | `34477e0dae` |
| Townsfolk garments and NPC appearance | NPC outfit work, exported clothing meshes, fitting around greaves and other equipped layers, and appearance integration. | [Townsfolk mesh exports](https://github.com/principialnostb/dfo-graphics-overhaul/tree/13.11-Dev/src/assets/mw/meshes), `7d9e414a26`, `86d7f3c1c9` |

| Exact shipped asset in 13.12.2 | Git blob ID |
| --- | --- |
| `src/assets/mw/meshes/pixal_barbarian_cuirass.nif` | `e8236a54d3b6a45b2208109ad06e096a271e865a` |
| `src/assets/mw/meshes/pixal_wolf_cloak.nif` | `47c6f0c4f60b2cc1ef7ef51e926ebc20c074f0e8` |
| `src/assets/mw/meshes/pixal_wolf_cloak_black.nif` | `653fd3261101c21135411de3405f26fddfb4d041` |
| `src/assets/mw/meshes/pixal_wolf_cloak_brown.nif` | `6f62b96ec70e40416543420d9aa011558a6c575b` |
| `src/assets/mw/source/wolf_mantle_geometry.json.gz` | `f68e29b635c123943f4bdc2ddcd7365ff843e8cd` |

## Environment, buildings and props

| Work | BLOODBATH's contribution | Files and history |
| --- | --- | --- |
| Helbenar and rural Stonefalls | Building refresh, roof and facade materials, new masonry and wood details, doors, windows, fences and yard walls. Includes Helbenar houses 156 and 205, shop 245 and rural building variants. The underlying Daggerfall layouts are attributed separately. | [src/assets/buildings/helbenar](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/buildings/helbenar), [src/assets/buildings/stonefalls](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/buildings/stonefalls), `6da5d0bb32` |
| Helbenar regional vegetation | Regional trees, woodland meshes, meadow stems, shrubs and groundcover, including the Blender studies, exports and DFO presentation. | [src/assets/trees/helbenar](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/trees/helbenar), [src/assets/grass/helbenar](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/grass/helbenar), `b37e6534ea` |
| Town props | Carved shop signs, carts, weathered fences and yards, market props and waterside furnishings. The 04.12 cart pass includes new materials and refinement of spokes and rims. | [src/assets/buildings/shop-props](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/buildings/shop-props), `d332aa2c5e`, [13.12.2](https://github.com/principialnostb/dfo-graphics-overhaul/releases/tag/dfo-0412-v13.12.2) |
| Water fixtures and shorelines | 3D street and courtyard fountains, wells, pumps, reed racks, pond banks and water presentation. | `5319b09203`, `c2c1ecbb5d`, `e2ced156ba` |
| Dungeon, loot and garden models | DFO's 3D loot and treasure presentation, dungeon furnishings, decor, and crop and flower models. Existing donor meshes and artwork retain their own credits. | `4f336b289d`, `8ceba05db6` |
| Blood surface art | Pixel-art treatment, material integration and placement of the DFO blood effects. Source textures follow their original terms. | [src/assets/blood](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/blood), `8ceba05db6` |
| Helbenar harbor artwork | DFO art direction and integration of the moonlit harbor background into the game menu and launcher. | [src/assets/branding/moonlit-harbor.png](https://github.com/principialnostb/dfo-graphics-overhaul/tree/dfo-0412-v13.12.2/src/assets/branding/moonlit-harbor.png), [13.12.2](https://github.com/principialnostb/dfo-graphics-overhaul/releases/tag/dfo-0412-v13.12.2) |

## Credits and licenses

The repository's [LICENSE](LICENSE) and applicable third-party notices continue to govern distributed material. Attribution of DFO's own work does not change rights in Bethesda material, the inherited codebase or third-party assets. Sources and licensed components should keep their original notices.
