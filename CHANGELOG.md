## Unreleased

* Fixed `tilelive-copy` crashing on its first progress report, since `util.print`
  no longer exists.

## 5.14.2

* Fixed `CopyTask`'s periodic state autosave (`lib/copytask.js`, used during
  exports) crashing the process on current Node. It called `fs.writeFile`
  with no callback, which older Node tolerated but current Node rejects
  with `TypeError [ERR_INVALID_ARG_TYPE]`, thrown from inside a `setInterval`
  with nothing to catch it. Only affects jobs that run long enough for the
  60-second autosave to actually fire.

## 5.14.1

* Updated the `engines` field (was still `>= 0.6.0 < 0.11.0`, stale since the
  Node 8 era) to reflect what's actually required now, since it was
  triggering a spurious npm EBADENGINE warning on every install despite
  tilelive working fine on current Node.

## 5.14.0

* Forked this into the tilemill-project from florianf's version.
* Upgraded all dependencies, fixed some test code errors that resulted from that, made the registration of tilelive protocols more robust to account for the different naming conventions and scoping used by the protocol package names.

## 5.13.0

* Don't know what all was done between 4.5.3 and when pauloviera forked from the mapbox version. See [https://github.com/mapbox/tilelive](https://github.com/mapbox/tilelive) for that history.
* pauloviera forked from mapbox and then made one commit to add dummy argument to the setters.
* florianf forked from pauloviera and then made one commit with fixes for Node 8.
* This is the version that was being used in tilemill 0.10.x and 1.0.1.

## 4.5.3

* Add tilelive.auto method from tilelive-copy for detection and autoloading of
  protocol modules.

## 4.5.2

* Declare support for node v0.10.x in package.json

## 4.5.1

* Minor package.json fixes and updated dependencies

## 4.5.0

* Bug fixes.
* Removes underscore, step dependencies.

## 4.4.0

* Remove deprecated tilelive.copy method in favor of CopyTask.
* Rewrite tilelive-copy with better interface and detection of protocols.

## 4.3.3

* Remove uncaughtException handler from CopyTask.

## 4.3.2

* More lenient validation of north and south bbox values.
* CopyTask treats 'Tile|Grid does not exist' errors as skips.
* CopyTask can now accept loaded tilelive sources.
* Add "all" and "clean" rules to Makefile, by @strk.

## 4.3.1

* Node v0.8 support.

## 4.3.0

* Bug fixes for CopyTask.
* Removes use of `putDuplicateTile` from TileSink interface.

## 4.2.0

* Rewritten copy command with swappable schemes.

## 4.1.0

* Tilesources are not verify()'ed automatically during info(). Clients must now
  do this.

## 4.0.0

* Updated to use Tilestore/Tilesink/Tilesource interface
* Uses the TileJSON format internally
* Switched to Tilestore URIs
* Interfaces updated to XYZ. Order of parameters is now z, x, y
* Added copy command

## 3.0.0

Split out `tilelive-mapnik`, `mbtiles` backends.

## 2.0.3

This release is all distribution fixes:

* Uses devDependencies to support docs and testing
* Fixes test that depended on node-get
* Removes tilelive_server example: replaced by [geode](https://github.com/mapbox/geode).

## 2.0.2

* Now uses and requires node-mapnik 0.3.0

## 2.0.1

Minor release: adds `Pool` argument to `Tile.getMap()`, to let users dispose of used maps.

## 2.0.0

* `node-sqlite3` replaces `node-sqlite` for better performance and stability.
* deep render grid support - `layer.json` now supports legends and interaction.
* `server.js` removed from examples
* `tilelive_server.js` added to `bin/`

## 1.1.0

* Tiles no longer accept `tile` as a scheme. TMS or XYZ are required; TMS is default.
* options.mapfile is now options.datasource, and can accept a Carto MML object.

