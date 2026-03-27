package com.cfs.Weather_App.dto;

import java.util.List;

public class weatherForeCust {
    private WeatherResponse weatherResponse;
    private List<DaysTemp> daysTemp;

    public WeatherResponse getWeatherResponse() {
        return weatherResponse;
    }

    public void setWeatherResponse(WeatherResponse weatherResponse) {
        this.weatherResponse = weatherResponse;
    }

    public List<DaysTemp> getDaysTemp() {
        return daysTemp;
    }

    public void setDaysTemp(List<DaysTemp> daysTemp) {
        this.daysTemp = daysTemp;
    }
}
