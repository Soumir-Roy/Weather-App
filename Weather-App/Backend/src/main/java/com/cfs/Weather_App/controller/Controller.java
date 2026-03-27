package com.cfs.Weather_App.controller;

import com.cfs.Weather_App.dto.weatherForeCust;
import com.cfs.Weather_App.dto.WeatherResponse;
import com.cfs.Weather_App.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/weather")
@CrossOrigin

public class Controller {
    @Autowired
    private WeatherService service;
    @GetMapping("/{city}")

    public String  getWeatherData(@PathVariable String city)
    {
        return service.test();
    }

    @GetMapping("/my/{city}")

    public WeatherResponse getWeather(@PathVariable String city)
    {
        return service.getData(city);
    }

    @GetMapping("/forecast")

    public weatherForeCust getforecast(@RequestParam String city, @RequestParam int days)
    {
        return service.getforecust(city, days);
    }
}
