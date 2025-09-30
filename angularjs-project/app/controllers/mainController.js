myApp.controller('MainController', ['$scope', '$rootScope', function($scope, $rootScope) {
    console.log('MainController initialized');
    
    $rootScope.user = null;

    $scope.pageTitle = 'Main Page';

}]);