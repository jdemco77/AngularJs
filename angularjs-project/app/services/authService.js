myApp.factory('AuthService', [function() {
  var user = {
    isLoggedIn: false,
    username: 'Guest',
    role: 'visitor'
  }

  function login(userName, password) {
    if (!password || password.length <= 8) {
      return false;
    }
    user.username = userName || 'User';
    user.isLoggedIn = true;
    return true;
  }

  function logout() {
    user.isLoggedIn = false;
    user.username = 'Guest';
  }

  function getUserName(){
    return this.user.username;
  }

  return {
    getUser: function() { return user; },
    login: login,
    logout: logout,
    isAuthenticated: function() { return !!user.isLoggedIn; },
  };

}]);
