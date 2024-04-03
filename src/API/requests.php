<?php

use src\Router;

require_once 'src/router.php';

$router = new Router();

$router->GET('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->POST('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->PUT('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->DELETE('/api/requests', ["test"], function($test){
    echo json_encode($test);
});

$router->run();
