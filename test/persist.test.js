var assert = require('assert');
var fs = require('fs');
var os = require('os');
var path = require('path');
var execFile = require('child_process').execFile;
var tilelive = require('../');
tilelive.protocols['mbtiles:'] = require('@mapbox/mbtiles');

describe('persisting state', function() {
    var dir, setIntervalOriginal, persist;

    beforeEach(function() {
        dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tilelive-'));
        // Catch the once-a-minute state writer, to run it without the wait.
        setIntervalOriginal = global.setInterval;
        global.setInterval = function(fn, ms) {
            if (ms === 60000) persist = fn;
            return setIntervalOriginal.apply(this, arguments);
        };
    });

    afterEach(function() {
        global.setInterval = setIntervalOriginal;
        fs.rmSync(dir, { recursive: true, force: true });
    });

    function copy(job, callback) {
        var scheme = tilelive.Scheme.create('scanline', {
            bbox: [ -10, -10, 10, 10 ],
            minzoom: 3,
            maxzoom: 4
        });
        var task = new tilelive.CopyTask(
            'mbtiles://' + __dirname + '/fixtures/plain_1.mbtiles',
            'mbtiles://' + dir + '/persist.mbtiles', scheme, job);
        task.on('error', callback);
        task.start(function(err) {
            if (err) return callback(err);
            callback(null, task);
        });
    }

    it('should write the job file while copying', function(done) {
        var job = path.join(dir, 'persist.job');
        copy(job, function(err, task) {
            if (err) return done(err);
            persist();
            task.on('finished', function() {
                assert.ok(JSON.parse(fs.readFileSync(job, 'utf8')).scheme);
                done();
            });
        });
    });

    it('should keep copying when the job file cannot be written', function(done) {
        copy(path.join(dir, 'missing', 'persist.job'), function(err, task) {
            if (err) return done(err);
            persist();
            task.on('finished', done);
        });
    });

    it('should report progress from the command line', function(done) {
        execFile(process.execPath, [
            path.join(__dirname, '../bin/copy'),
            '--minzoom=3', '--maxzoom=4', '--bbox=-10,-10,10,10',
            'mbtiles://' + __dirname + '/fixtures/plain_1.mbtiles',
            'mbtiles://' + dir + '/cli.mbtiles'
        ], { cwd: dir }, function(err, stdout) {
            if (err) return done(err);
            assert.ok(/100\.0000%/.test(stdout), stdout);
            assert.ok(/Finished\./.test(stdout), stdout);
            done();
        });
    });
});
