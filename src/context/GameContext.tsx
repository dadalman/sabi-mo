import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { GameState, Card, Deck } from "../types";

interface GameAction {
  type: string;
  payload?: any;
}

interface GameContextType {
  state: GameState;
  startGame: (deck: Deck) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  answerQuestion: (isCorrect: boolean) => void;
  nextQuestion: () => void;
  updateTime: (timeRemaining: number) => void;
}

const initialState: GameState = {
  currentCardIndex: 0,
  score: 0,
  timeRemaining: 0,
  isGameActive: false,
  isPaused: false,
  correctAnswers: 0,
  totalQuestions: 0,
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case "START_GAME":
      return {
        ...state,
        currentCardIndex: 0,
        score: 0,
        timeRemaining: action.payload.totalTime,
        isGameActive: true,
        isPaused: false,
        correctAnswers: 0,
        totalQuestions: action.payload.totalCards,
      };
    case "PAUSE_GAME":
      return {
        ...state,
        isPaused: true,
      };
    case "RESUME_GAME":
      return {
        ...state,
        isPaused: false,
      };
    case "END_GAME":
      return {
        ...state,
        isGameActive: false,
        isPaused: false,
      };
    case "ANSWER_QUESTION":
      return {
        ...state,
        score: state.score + (action.payload.isCorrect ? 100 : 0),
        correctAnswers:
          state.correctAnswers + (action.payload.isCorrect ? 1 : 0),
      };
    case "NEXT_QUESTION":
      return {
        ...state,
        currentCardIndex: state.currentCardIndex + 1,
      };
    case "UPDATE_TIME":
      return {
        ...state,
        timeRemaining: action.payload,
      };
    default:
      return state;
  }
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = (deck: Deck) => {
    const totalTime = deck.cards.reduce((acc, card) => acc + card.timeLimit, 0);
    dispatch({
      type: "START_GAME",
      payload: { totalCards: deck.cards.length, totalTime },
    });
  };

  const pauseGame = () => {
    dispatch({ type: "PAUSE_GAME" });
  };

  const resumeGame = () => {
    dispatch({ type: "RESUME_GAME" });
  };

  const endGame = () => {
    dispatch({ type: "END_GAME" });
  };

  const answerQuestion = (isCorrect: boolean) => {
    dispatch({
      type: "ANSWER_QUESTION",
      payload: { isCorrect },
    });
  };

  const nextQuestion = () => {
    dispatch({ type: "NEXT_QUESTION" });
  };

  const updateTime = (timeRemaining: number) => {
    dispatch({
      type: "UPDATE_TIME",
      payload: timeRemaining,
    });
  };

  const value: GameContextType = {
    state,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    answerQuestion,
    nextQuestion,
    updateTime,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
