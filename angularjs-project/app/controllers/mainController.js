myApp.controller('MainController', ['$scope', '$rootScope', function($scope, $rootScope) {
    console.log('MainController initialized');
    
    $scope.pageTitle = 'Main Page';
    $scope.currentUser = {
        name: 'John Doe',
        role: 'Developer'
    };

    

}]);