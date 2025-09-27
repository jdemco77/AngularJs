myApp.controller('HeaderController', ['$scope', '$rootScope', function($scope, $rootScope) {
    $scope.headers=["Home","About","Contact","Login"];

    $scope.user = {
        loggedIn: false,
        avatar: null
    };

}]);