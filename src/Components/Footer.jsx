import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoTwitter } from "react-icons/io";
import { FaTiktok } from "react-icons/fa";
function Footer() {
    return (
         <div className="">

            <footer className="bg-gradient-to-br from-rose-900 to-purple-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaTiktok className="w-6 h-6" />
                <h3>Hayat Market</h3>
              </div>
              <p className="text-rose-100 text-sm">
               highly quality products and we offer a wide clothes and electronics.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-rose-100">
                <li><a href="#" className="hover:text-white transition-colors">Clothes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Electronics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Perfums</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Sets</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-rose-100">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Newsletter</h4>
              <p className="text-sm text-rose-100 mb-4">Subscribe for exclusive offers</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-rose-200 focus:outline-none focus:border-white/40"
                />
                <button className="bg-white text-rose-900 px-6 py-2 rounded-full hover:bg-rose-50 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-rose-800 pt-8 text-center text-sm text-rose-100">
            <p>© 2025 Hayat Market. All rights reserved.</p>
          </div>
        </div>
      </footer>

            {/* <div className="flex gap-70">
                <div className="ml-20">
                    <h1 className="text-2xl font-semibold ">Hayat Market</h1>
                    <p>welcome to the best company ever time we worka <br />
                     and we help you all the time you'r needs are met </p>

                     <div className="flex gap-3 text-3xl pt-5 ">
                        <div><FaFacebook /></div>
                        <div><FaInstagram /></div>
                        <div><IoLogoTwitter /></div>
                        <div><FaTiktok /></div>
                     </div>
                </div>

                <div>
                    <h1 className="text-2xl font-semibold "> Quick Links</h1>
                    <ul>
                        <li>Home</li>
                        <li>Product</li>
                        <li>Blog</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div >
                    <h1 className="text-2xl font-semibold ">Legal</h1>
                    <ul>
                        <li>Terms of Service</li>
                        <li>Privacy Policy</li>
                        <li>Cookie Policy</li>
                    </ul>
                </div>
            </div>

            <div className="border-2 border-white w-[90%] ml-15 mt-5 ">

            </div>



            <div className="text-center mt-5">
                <p>&copy; 2026 Your Company. All rights reserved.</p>
            </div> */}
        </div>
    );
}

export default Footer