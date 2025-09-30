var myApp = angular.module('myApp', ['ngRoute']);

myApp.config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $locationProvider.html5Mode(false);
    $locationProvider.hashPrefix('!');

    $routeProvider
        .when('/', {
            templateUrl: '../views/home.html',
            controller: 'HomeController'
        })
        .when('/about', {
            templateUrl: '../views/about.html',
            controller: 'AboutController'
        })
        .when('/contact', {
            templateUrl: '../views/contact.html',
            controller: 'ContactController'
        })
        .when('/login', {
            templateUrl: '../views/login.html',
            controller: 'LoginController'
        })
        .otherwise({
            redirectTo: '/'
        });
}]);

myApp.run(['$rootScope', function($rootScope) {
    console.log('App run phase');
    $rootScope.appName = 'Legacy AngularJS App';

    // Initialize a shared user object on $rootScope for simple cross-controller sharing
    $rootScope.user = {
        loggedIn: false,
        name: 'Guest'
    };
}]);