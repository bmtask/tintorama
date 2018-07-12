var shell = require('shelljs');

var output = ""
shell.exec('git submodule init')
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmtsimplelayout.git packages/bmtsimplelayout --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmttabular.git packages/bmttabular --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmtreactiveaggregate.git packages/bmtreactiveaggregate --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmtexportcsv.git packages/bmtexportcsv --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmtautoforminputs.git packages/bmtautoforminputs --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmtcms.git packages/bmtcms --force', {silent:false}).stdout;
// output = shell.exec('git submodule add https://bitbucket.org/BMTASK/bmthealthcheck.git packages/bmthealthcheck --force', {silent:false}).stdout;
// shell.exec('git submodule update --remote')
shell.exec('git submodule sync')
shell.exec('git submodule update')
