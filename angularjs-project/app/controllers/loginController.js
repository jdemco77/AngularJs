myApp.controller('LoginController', ['$scope', '$rootScope', 'AuthService', '$location',  function($scope, $rootScope, AuthService,$location) {
    $scope.username = '';
    $scope.password = '';
    $scope.rememberMe = false;

    $scope.mainPageMessage = 'Welcome to the Login Page';
    $scope.credentialMessage = 'Please enter your credentials to log in.';

    $scope.submitLogin = function() {
        console.log("login submited from LoginCOntroller")
        var wasSuccessfulLogin = AuthService.login($scope.username, $scope.password);
        if (!wasSuccessfulLogin) {
            $scope.mainPageMessage = 'Login failed: password must be at least 8 characters long.';
            return;
        }
        
        $scope.username = '';
        $scope.password = '';

        var user = AuthService.getUser();
        $rootScope.user = user; 
        $scope.mainPageMessage = 'Login successful! Welcome, ' + user.username + '.';
        $location.path('/');
    };

}]);