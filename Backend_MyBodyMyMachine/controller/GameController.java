package com.example.backend_mybodymymachine.controller;

import com.example.backend_mybodymymachine.service.GameSessionManager;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/game")
public class GameController {

    @PostMapping("/start")
    public String startGame(@RequestParam String username) {
        GameSessionManager session = GameSessionManager.getInstance();

        session.setUsername(username);
        session.resetGame();

        return "Joc început pentru " + username;
    }

    @PostMapping("/correct-answer")
    public String correctAnswer() {
        GameSessionManager session = GameSessionManager.getInstance();

        session.increaseScore();
        session.nextOrgan();

        return "Răspuns corect! Scor: " + session.getCurrentScore();
    }

    @GetMapping("/status")
    public String gameStatus() {
        GameSessionManager session = GameSessionManager.getInstance();

        return "User: " + session.getUsername() +
                ", Scor: " + session.getCurrentScore() +
                ", Organ curent: " + session.getCurrentOrganIndex();
    }
}
