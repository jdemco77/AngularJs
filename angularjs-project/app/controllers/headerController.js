myApp.controller('HeaderController', ['$scope', '$rootScope','AuthService',
    function($scope, $rootScope,AuthService) {
    
    $scope.headers=["Home","About","Contact","Login"];
    $rootScope.user = AuthService.getUser(); 

}]);