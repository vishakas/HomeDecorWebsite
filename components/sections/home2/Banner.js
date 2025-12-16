"use client";
import React from "react";

export default function Banner() {
  return (
    <>
      <section className="banner_style_two">
        <div className="container">
          <div className="row">
            <div className="col-xl-6 col-lg-6 col-md-12">
              <div className="banner_content">
                <div className="tag_text">
                  <h6>Home Decor Inspiration</h6>
                </div>
                <h1>
                  Style Your Space, <br /> Love Your Home
                </h1>
                <p>
                  Discover creative ideas, expert tips, and beautiful products
                  to transform every room into your dream space.
                </p>
                <div className="subscribe-inner">
                  <form
                    action="https://formsubmit.co/sujalsukoimk5@gmail.com"
                    method="POST"
                    className="subscribe-form"
                  >
                    <input
                      type="hidden"
                      name="_subject"
                      value="🎉 New Subscriber Alert!"
                    />
                    <input type="hidden" name="_template" value="box" />
                    <input type="hidden" name="_captcha" value="false" />

                    <div className="form-group">
                      <input
                        type="email"
                        name="Subscriber's Email"
                        placeholder="Enter your email"
                        required
                      />
                      <button type="submit" className="btn_style_one">
                        Subscribe
                      </button>
                    </div>
                  </form>
                </div>
                <div className="income_chart float-bob-y">
                  <div className="title_box">
                    <h6>Rooms Styled</h6>
                    <div className="rate">+ 1,250</div>
                  </div>
                  <div className="percentage">
                    <i className="fa-solid fa-arrow-trend-up"></i> +18% this
                    year
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-12">
              <div
                className="banner_left_image"
                data-aos="fade-left"
                data-aos-easing="linear"
                data-aos-duration="500"
              >
                <div className="row">
                  <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 clomun">
                    <div className="chart_box float-bob-y">
                      <div className="tranding_icon">
                        <i className="icon-4"></i>
                      </div>
                      <div className="shape_four">
                        <img
                          src="assets/images/icons/shape_icon_4.png"
                          alt=""
                        />
                      </div>
                      <div className="chart_image">
                        <img
                          src="https://www.orangetree.in/cdn/shop/files/Gallery-1ChiyoL-ShapedSofaBuyOnline.jpg?v=1722852692"
                          alt=""
                        />
                      </div>
                    </div>
                    <div className="income_chart float-bob-y">
                      <div className="title_box">
                        <h6>Our Products</h6>
                        <div className="rate">
                          Decor that speaks your style.
                        </div>
                      </div>
                      <div className="percentage">
                        <i className="fa-solid fa-arrow-trend-up"></i> +67%
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 clomun">
                    <div className="banner_image_two">
                      <img
                        src="https://i.pinimg.com/1200x/6c/43/8d/6c438da89baaed7bb7ed0bb724f763ef.jpg"
                        alt=""
                      />
                    </div>
                    <div className="banner_image_two">
                      <img
                        src="https://i.pinimg.com/1200x/b1/49/bf/b149bfa07dfaca0a492d4988140c02fd.jpg"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
