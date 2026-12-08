using Microsoft.AspNetCore.Mvc;
using ShopPulse.Backend.Models;

namespace ShopPulse.Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        /// <summary>
        /// A static list of products to simulate a database for demonstration purposes.
        /// We will use this list to return product data in our API endpoints.
        /// Later , this can be replaced with a real database or data source.
        /// </summary>
        private static readonly List<Product> Products = new()
    {
        new Product { Id = 1, Name = "Wireless Mechanical Keyboard", Description = "RGB backlighting with tactile switches", Price = 129.99m, Category = "Electronics", StockQuantity = 15, ImageUrl = "https://images.pexels.com/photos/5380584/pexels-photo-5380584.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 2, Name = "Ergonomic Vertical Mouse", Description = "Reduces wrist strain during long coding sessions", Price = 59.99m, Category = "Electronics", StockQuantity = 22, ImageUrl = "https://images.pexels.com/photos/36343363/pexels-photo-36343363.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 3, Name = "UltraWide Monitor 34-inch", Description = "Curved IPS display with 144Hz refresh rate", Price = 499.99m, Category = "Monitors", StockQuantity = 8, ImageUrl = "https://images.pexels.com/photos/7031696/pexels-photo-7031696.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 4, Name = "USB-C Docking Station", Description = "7-in-1 hub with HDMI, USB 3.0, and card reader", Price = 79.99m, Category = "Electronics", StockQuantity = 18, ImageUrl = "https://images.pexels.com/photos/4195406/pexels-photo-4195406.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 5, Name = "Mechanical Switch Tester", Description = "Test 9 different mechanical switch types before buying", Price = 24.99m, Category = "Accessories", StockQuantity = 35, ImageUrl = "https://images.pexels.com/photos/6460801/pexels-photo-6460801.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 6, Name = "4K Webcam 60fps", Description = "Professional streaming quality with noise-canceling mic", Price = 179.99m, Category = "Electronics", StockQuantity = 12, ImageUrl = "https://images.pexels.com/photos/31726723/pexels-photo-31726723.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 7, Name = "Gaming Headphones", Description = "7.1 surround sound with wireless connectivity", Price = 149.99m, Category = "Audio", StockQuantity = 28, ImageUrl = "https://images.pexels.com/photos/10670819/pexels-photo-10670819.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 8, Name = "Laptop Stand Adjustable", Description = "Premium aluminum construction, portable design", Price = 49.99m, Category = "Accessories", StockQuantity = 42, ImageUrl = "https://images.pexels.com/photos/4792712/pexels-photo-4792712.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 9, Name = "Monitor Light Bar", Description = "Reduces eye strain with auto-brightness adjustment", Price = 99.99m, Category = "Lighting", StockQuantity = 16, ImageUrl = "https://images.pexels.com/photos/7107482/pexels-photo-7107482.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" },
        new Product { Id = 10, Name = "Wireless Charging Pad", Description = "Fast 15W charging for compatible devices", Price = 34.99m, Category = "Electronics", StockQuantity = 50, ImageUrl = "https://images.pexels.com/photos/5961044/pexels-photo-5961044.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop" }
    };

        [HttpGet]
        public ActionResult<IEnumerable<Product>> GetProducts()
        {
            Thread.Sleep(1500); // Simulate a delay of 1.5 seconds to mimic a real-world scenario
            return Ok(Products);
        }

        [HttpGet("{id}")]
        public ActionResult<Product> GetProduct(int id)
        {
            var product = Products.FirstOrDefault(p => p.Id == id);
            if (product == null)
            {
                return NotFound();
            }

            return Ok(product);
        }

    }
}
