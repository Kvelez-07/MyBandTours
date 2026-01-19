using MyBandTours.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace MyBandTours.Controllers
{
    public class BandToursController : Controller
    {
        private MYBANDTOURSEntities _context;

        public BandToursController() => _context = new MYBANDTOURSEntities();

        #region Views MVC 5

        public ActionResult Home() => View();

        public ActionResult AdminDashboard() => View();

        public ActionResult Add() => View();

        public ActionResult Edit() => View();

        public ActionResult Delete() => View();

        #endregion

        #region Entity Framework CURD Operations

        public JsonResult GetConcerts()
        {
            var concerts = _context.GetConcerts().ToList();
            return Json(new { Code = 1, JsonResponseConcerts = concerts }, JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetConcertByBand(string bandName)
        {
            var concerts = _context.GetConcertByBand(bandName).Where(c => c.Band.ToLower().Trim() == bandName.ToLower().Trim()).ToList();
            return Json(new { Code = 1, JsonResponseConcerts = concerts }, JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetConcertByLocation(string location)
        {
            var concerts = _context.GetConcertByLocation(location).Where(c => c.Location.ToLower().Trim() == location.ToLower().Trim()).ToList();
            return Json(new { Code = 1, JsonResponseConcerts = concerts }, JsonRequestBehavior.AllowGet);
        }

        public JsonResult AddConcert(string code, string band, string genre, DateTime concertDate, TimeSpan concertTime, string country, string location)
        {
            try
            {
                _context.AddConcert(code, band, genre, concertDate, concertTime, country, location);
                _context.SaveChanges();
                return Json(new { Code = 1, Message = "Concert added successfully" }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { Code = 0, Message = "Error adding concert: " + ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }

        public JsonResult UpdateConcert(string code, string band, string genre, DateTime concertDate, TimeSpan concertTime, string country, string location)
        {
            try
            {
                _context.UpdateConcert(code, band, genre, concertDate, concertTime, country, location);
                _context.SaveChanges();
                return Json(new { Code = 1, Message = "Concert updated successfully" }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { Code = 0, Message = "Error updating concert: " + ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }

        // In BandToursController.cs
        public JsonResult DeleteConcert(string code)
        {
            try
            {
                _context.DeleteConcert(code);
                _context.SaveChanges();
                return Json(new { Code = 1, Message = "Concert deleted successfully" }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { Code = 0, Message = "Error deleting concert: " + ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        #endregion
    }
}