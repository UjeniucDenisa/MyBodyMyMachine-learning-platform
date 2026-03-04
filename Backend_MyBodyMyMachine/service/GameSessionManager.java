package com.example.backend_mybodymymachine.service;

public class GameSessionManager {

    // instanța unică
    private static GameSessionManager instance;

    // datele sesiunii de joc
    private String username;
    private int currentScore;
    private int currentOrganIndex;

    // constructor privat
    private GameSessionManager() {
        currentScore = 0;
        currentOrganIndex = 0;
    }

    // acces global la instanță
    public static synchronized GameSessionManager getInstance() {
        if (instance == null) {
            instance = new GameSessionManager();
        }
        return instance;
    }

    // logica jocului
    public void resetGame() {
        currentScore = 0;
        currentOrganIndex = 0;
    }

    public void increaseScore() {
        currentScore++;
    }

    public void nextOrgan() {
        currentOrganIndex++;
    }

    // getters & setters
    public int getCurrentScore() {
        return currentScore;
    }

    public int getCurrentOrganIndex() {
        return currentOrganIndex;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
