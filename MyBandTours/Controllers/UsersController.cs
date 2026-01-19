using MyBandTours.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace MyBandTours.Controllers
{
    public class UsersController : Controller
    {
        private MYBANDTOURSEntities _context;

        public UsersController() => _context = new MYBANDTOURSEntities();

        public ActionResult Login() => View();

        public JsonResult UserLogin(string Username, string Password)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == Username && u.Password == Password);
            if (user != null) {
                Session["Username"] = user.Username;
                ViewBag.Username = user.Username;
                _context.UserLogin(user.Username, user.Password);
                return Json(new { Code = 1, Message = "Login successful" });
            }
            return Json(new { Code = -1, Message = "Invalid username or password" });
        }

        public ActionResult Logout()
        {
            Session["Username"] = null;
            Session.Abandon();
            Session.Clear();
            return RedirectToAction(nameof(Login));
        }
    }
}