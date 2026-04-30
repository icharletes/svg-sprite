const gulp = require('gulp');
const svgSprite = require('gulp-svg-sprite');
const svgmin = require('gulp-svgmin');
const replace = require('gulp-replace');

const config = {

    shape: {
        transform: []
    },

    mode: {
        symbol: {
            dest: '.',
            sprite: 'sprite.svg'
        }
    },

    svg: {
        xmlDeclaration: false,
        doctypeDeclaration: false
    }

};

function sprite() {

    return gulp.src('src/icons/*.svg')

        .pipe(svgmin())

        .pipe(replace(/fill="#000"/g, 'fill="var(--icon-fill, currentColor)"'))

        .pipe(replace(/stroke="#000"/g, 'stroke="var(--icon-stroke, currentColor)"'))

        .pipe(svgSprite(config))

        .pipe(gulp.dest('dist/assets/icons'));

}

function watchFiles() {

    gulp.watch(
        'src/icons/*.svg',
        sprite
    );

}

exports.sprite = sprite;
exports.watch = watchFiles;
exports.default = sprite;