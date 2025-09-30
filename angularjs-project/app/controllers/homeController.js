myApp.controller('HomeController', ['$scope', '$rootScope', 'AuthService', function($scope, $rootScope, AuthService) {
    $scope.pageTitle="Home Page";
    $rootScope.user = AuthService.getUser();    



}]);