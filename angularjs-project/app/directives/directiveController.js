myApp.controller('DirectiveController', ['$scope', function($scope) {
    $scope.isVisible = true;
    $scope.isActive = true;
    $scope.isHighlighted = false;
    $scope.user = { isAdmin: true, role: 'admin' };
    
    $scope.myStyle = {
        'color': 'red',
        'font-weight': 'bold'
    };

}]);