const uglify = require("grunt-contrib-uglify");

module.exports = function(grunt){
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),//ler pastas do package.json
        //ambiente padrão de desenvolvimento(máquina de local)
        less: {
            development: {
                files: {//atalho pasta de saída//atalho pasta de entrada
                    'dev/styles/main.css': 'src/styles/main.less'
                }
            },
            //ambiente de produção (build)
            production: {
                options: {
                    compress: true,//(comprimir)
                },
                files: {//atalho pasta de saída//atalho pasta de entrada
                    'dist/styles/main.min.css': 'src/styles/main.less'
                }
            }
        },
        //configuração do watch(assistir)
        watch: {
            less: {
                files: ['src/styles/**/*.less'],//(arquivos)
                tasks: ['less:development']//(tarefas)
            },
            //para sempre obeservar o HTML para que o replace sempre aconteça
            html: {
                files: ['src/index.html'],//(arquivos)
                tasks: ['replace:dev']//(tarefas)
            }
        },
        //configuração do replace(substituir)
        replace: {
            dev: {
                options: {
                    patterns: [//(padrões)
                        {
                            match: 'ENDERECO_DO_CSS',//(corresponder)
                            replacement: './styles/main.css'//(substituição)
                        },
                        {//p/ o HTML importe o arquivo do "main.js"
                            match: 'ENDERECO_DO_JS',//(corresponder)
                            replacement: '../src/scripts/main.js'//(substituição)
                        }
                    ]
                },
                files: [//(arquivos)
                    {
                        expand: true,//(expandir)
                        flatten: true,//(achatar)
                        src: ['src/index.html'],
                        dest: 'dev/'
                    }
                ]
            },
            dist: {
                options: {
                    patterns: [//(padrões)
                        {
                            match: 'ENDERECO_DO_CSS',//(corresponder)
                            replacement: './styles/main.min.css'//(substituição)
                        },
                        {
                            match: 'ENDERECO_DO_JS',//(corresponder)
                            replacement: './scripts/main.min.js'//(substituição)
                        }
                    ]
                },
                files: [//(arquivos)
                    {
                        expand: true,//(expandir)
                        flatten: true,//(achatar)
                        src: ['prebuild/index.html'],
                        dest: 'dist/'
                    }
                ]
            }
        },
        //minificação do HTML
        htmlmin: {
            dist: {
                options: {
                    removeComments: true,//(remover comentários)
                    collapseWhitespace: true//(recolher espaço em branco)
                },
                files: {//(arquivos)
                    'prebuild/index.html': 'src/index.html'
                }
            }
        },
        //p/ apagar pastas temporárias 
        clean: ['prebuild'],//as pasta a serem apagadas
        //p/ comprimir o javascript
        uglify: {//(enfear)
            target: {//(alvo)
                files: {
                    'dist/scripts/main.min.js': 'src/scripts/main.js'
                }
            }
        }
    })

    //carregamento de plugins (loadNpmTasks -> carregar tarefas npm)
    grunt.loadNpmTasks('grunt-contrib-less');//LESS
    grunt.loadNpmTasks('grunt-contrib-watch');//watch(assistir)
    grunt.loadNpmTasks('grunt-replace');//replace(substituir)
    grunt.loadNpmTasks('grunt-contrib-htmlmin');//minificação do HTML
    grunt.loadNpmTasks('grunt-contrib-clean');//p/ apagar pastas temporárias
    grunt.loadNpmTasks('grunt-contrib-uglify');//p/ comprimir o javascript
    
    //declaração de tarefas
    grunt.registerTask('default',['watch']);//para aplicação do ambiente de desenvolvimento (ambiente padrão de criação do projeto)
    grunt.registerTask('build',['less:production', 'htmlmin:dist', 'replace:dist', 'clean', 'uglify']);//para aplicação do ambiente protutivo (ambiente de produção)
}