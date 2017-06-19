module.exports = function (grunt) {
    grunt.initConfig({
        autoprefixer: {
            dist: {
                files: {
                    'gruntStyleCompleter.css': 'gruntStyleCompleter.css'
                }
            }
        },
        watch: {
            styles: {
                files: ['gruntStyleCompleter.css'],
                tasks: ['autoprefixer']
            }
        }
    });
    grunt.loadNpmTasks('grunt-autoprefixer');
    grunt.loadNpmTasks('grunt-contrib-watch');
};
