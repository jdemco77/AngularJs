myApp.controller('HomeController', ['$scope', function($scope) {
    $scope.message = 'Welcome to the Home page!';
}]);

myApp.controller('AboutController', ['$scope', function($scope) {
    $scope.message = 'This is the About page.';
}]);

myApp.controller('ContactController', ['$scope', function($scope) {
    $scope.message = 'Contact us at contact@example.com.';
}]);

myApp.controller('LoginController', ['$scope', function($scope) {
    $scope.message = 'login page';
}]);