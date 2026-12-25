import React from "react";
import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom';
import Hero from "../landing_page/home/Hero";
import {BrowserRouter} from "react-router-dom"

// Test Suite

describe("Hero Component", ()=>{
     test("render hero image", ()=>{
        render(
        <BrowserRouter>
       <Hero/> 
       </BrowserRouter>
        );
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', "media/homeHero.png")
    });
});