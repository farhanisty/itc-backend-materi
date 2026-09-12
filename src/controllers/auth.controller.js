export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  register = async (req, res, next) => {
    try {
      const result = await this.authService.register(req.body);
      return res.status(201).json({
        status: true,
        message: 'User registered successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const result = await this.authService.login(req.body);
      return res.status(200).json({
        status: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
      const result = await this.authService.refreshToken(refreshToken);
      return res.status(200).json({
        status: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
      const userId = req.user.id;

      await this.authService.logout(userId, refreshToken);
      return res.status(200).json({
        status: true,
        message: 'Logged out successfully'
      });
    } catch (error) {
      next(error);
    }
  };
}
