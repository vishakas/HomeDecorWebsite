'use client'
import React from 'react'
import Link from "next/link"

export default function Service() {
    return (
        <> 
        <section className="service_section_two">
            <div className="container">        
                <div className="section_title centred">
                    <div className="tag_text"><h6>Our Products</h6></div>
                    <h2>Home Decor We Provide</h2>
                </div>
                <div className="row">
                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="500">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/1200x/dd/cc/30/ddcc30f944cb08e6e116c00bad22667a.jpg" alt="Elegant Curtains" />
                            </div>
                            <h4>Elegant Curtains</h4>
                            <p>Premium fabrics and timeless designs to give your windows a stylish makeover.</p>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="550">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/736x/7c/61/44/7c61440066fa4dca581103acc1833bc3.jpg" alt="Designer Rugs" />
                            </div>
                            <h4>Designer Rugs</h4>
                            <p>Soft textures and artistic patterns to bring warmth and character to your space.</p>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="600">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/736x/23/c5/a1/23c5a149b8d32ec34fb56912fd8a93bc.jpg" alt="Accent Lighting" />
                            </div>
                            <h4>Wooden Flooring</h4>
                            <p>Chic pendant lights and cozy lamps to set the perfect mood in every room.</p>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="650">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/1200x/80/97/73/809773abf583c0f3d825130c216eadd6.jpg" alt="Wall Art & Mirrors" />
                            </div>
                            <h4>Wall Art & Mirrors</h4>
                            <p>Bold art, minimalist prints, and elegant mirrors to define your walls.</p>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="700">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/1200x/23/03/a7/2303a7b2d6ccdf392c23623abfae6c60.jpg" alt="Mattreses" />
                            </div>
                            <h4>Mattresses</h4>
                            <p>Fresh greenery with stylish planters to bring life to your home interiors.</p>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6 col-sm-12">
                        <div className="service_block_one style_two" data-aos="fade-up" data-aos-duration="750">
                            <div className="service_image">
                                <img src="https://i.pinimg.com/1200x/6b/cc/01/6bcc0124aab9ab0cb9e83e2e7a96c8b3.jpg" alt="Wallpaper" />
                            </div>
                            <h4>Wallpapers</h4>
                            <p>Colorful and comfy cushions to refresh your sofas and beds instantly.</p>
                        </div>
                    </div>            
                </div>
            </div>
        </section>
        </>
    )
}
