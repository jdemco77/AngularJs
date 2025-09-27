myApp.controller('LoginController', ['$scope', '$rootScope', function($scope, $rootScope) {
    $scope.username = '';
    $scope.password = '';
    $scope.rememberMe = false;

    $scope.mainPageMessage = 'Welcome to the Login Page';
    $scope.credentialMessage = 'Please enter your credentials to log in.';

    $scope.submitLogin = function() {
        alert('Login submitted for user: ' + $scope.username + ' with password: ' + $scope.password);

        if ($scope.password.length <= 12) {
            alert('password must be longer than 12 characters');
        } else {
            $scope.mainPageMessage = 'Login successful! Welcome, ' + $scope.username + '.';
        }
    };

    console.log('LoginController initialized');
}]);