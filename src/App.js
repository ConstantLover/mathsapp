import React, { useState } from 'react';
import { RefreshCw, CheckSquare, Download, Play, Award } from 'lucide-react';
import './App.css';

const MathEvaluationGenerator = () => {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [numQuestions, setNumQuestions] = useState(20);
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [showAnswers, setShowAnswers] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [examFinished, setExamFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [examMode, setExamMode] = useState(false);

  const topics = [
    {
      category: "Racionalización y Simplificación",
      items: [
        "Racionalización de denominadores",
        "Simplificación de radicales",
        "Operaciones con radicales",
        "Expresiones con paréntesis y corchetes"
      ]
    },
    {
      category: "Proporcionalidad y Aplicaciones",
      items: [
        "Proporcionalidad directa",
        "Proporcionalidad inversa",
        "Problemas de telas y materiales",
        "Problemas de tiempo y trabajo",
        "Regla de tres simple y compuesta"
      ]
    },
    {
      category: "Lenguaje Algebraico",
      items: [
        "Traducción de expresiones verbales",
        "Operaciones algebraicas básicas",
        "Productos notables",
        "Diferencia de cubos",
        "Suma y diferencia de cubos",
        "Factorización completa"
      ]
    },
    {
      category: "Geometría - Áreas y Volúmenes",
      items: [
        "Áreas de figuras planas",
        "Perímetros y áreas compuestas",
        "Volúmenes de sólidos básicos",
        "Problemas de aplicación geométrica"
      ]
    },
    {
      category: "Funciones y Gráficas",
      items: [
        "Interpretación de gráficas",
        "Función lineal y cuadrática",
        "Lectura de coordenadas",
        "Análisis de comportamiento de funciones"
      ]
    },
    {
      category: "Rectas y Desigualdades",
      items: [
        "Ecuación de la recta",
        "Pendiente y intersecciones",
        "Inecuaciones lineales",
        "Sistemas de inecuaciones",
        "Interpretación gráfica"
      ]
    },
    {
      category: "Lógica y Razonamiento",
      items: [
        "Problemas de edades",
        "Problemas de lógica numérica",
        "Secuencias y patrones",
        "Problemas de aplicación práctica",
        "Razonamiento matemático"
      ]
    },
    {
      category: "Operaciones Complejas",
      items: [
        "Jerarquía de operaciones",
        "Operaciones con paréntesis y corchetes",
        "Expresiones numéricas complejas",
        "Simplificación de expresiones"
      ]
    }
  ];

  const questionBank = {
    "Racionalización de denominadores": [
      {
        question: "Racionaliza la expresión: 8/√2",
        options: ["a) 4√2", "b) 8√2", "c) 2√2", "d) √2"],
        answer: "a) 4√2",
        explanation: "8/√2 × √2/√2 = 8√2/2 = 4√2"
      }
    ],
    "Simplificación de radicales": [
      {
        question: "Simplifica la expresión: √72",
        options: ["a) 6√2", "b) 8√3", "c) 6√3", "d) 12√6"],
        answer: "a) 6√2",
        explanation: "√72 = √(36 × 2) = √36 × √2 = 6√2"
      }
    ],
    "Proporcionalidad directa": [
      {
        question: "Si 4 metros de tela cuestan Q60, ¿cuánto costarán 7 metros?",
        options: ["a) Q105", "b) Q120", "c) Q90", "d) Q84"],
        answer: "a) Q105",
        explanation: "Regla de tres: 4m → Q60, 7m → x. x = (7 × 60)/4 = Q105"
      }
    ],
    "Proporcionalidad inversa": [
      {
        question: "Si 6 obreros construyen una casa en 12 días, ¿en cuántos días la construirán 9 obreros?",
        options: ["a) 8 días", "b) 18 días", "c) 6 días", "d) 4 días"],
        answer: "a) 8 días",
        explanation: "Proporcionalidad inversa: 6 × 12 = 9 × x, entonces x = 72/9 = 8 días"
      }
    ],
    "Problemas de telas y materiales": [
      {
        question: "Ana compra 12 metros de tela. Usa 7.5 metros para hacer cortinas y el resto lo divide en 3 partes iguales. ¿Cuántos metros tiene cada parte?",
        options: ["a) 1.5 m", "b) 2 m", "c) 2.5 m", "d) 1 m"],
        answer: "a) 1.5 m",
        explanation: "Sobran: 12 - 7.5 = 4.5 metros. Cada parte: 4.5/3 = 1.5 metros"
      }
    ],
    "Traducción de expresiones verbales": [
      {
        question: "La expresión 'El doble de un número menos cinco' se escribe como:",
        options: ["a) 2x - 5", "b) 2(x - 5)", "c) x - 10", "d) 2x + 5"],
        answer: "a) 2x - 5",
        explanation: "Doble de x es 2x, menos 5 es 2x - 5"
      }
    ],
    "Productos notables": [
      {
        question: "Desarrolla la expresión: (x + 4)²",
        options: ["a) x² + 8x + 16", "b) x² + 4x + 16", "c) x² + 16", "d) x² + 8x + 8"],
        answer: "a) x² + 8x + 16",
        explanation: "(a + b)² = a² + 2ab + b² = x² + 2(x)(4) + 4² = x² + 8x + 16"
      }
    ],
    "Diferencia de cubos": [
      {
        question: "Factoriza la expresión: x³ - 8",
        options: ["a) (x - 2)(x² + 2x + 4)", "b) (x - 2)³", "c) (x + 2)(x² - 2x + 4)", "d) (x - 2)(x + 2)²"],
        answer: "a) (x - 2)(x² + 2x + 4)",
        explanation: "a³ - b³ = (a - b)(a² + ab + b²). Con a = x, b = 2: (x - 2)(x² + 2x + 4)"
      }
    ],
    "Suma y diferencia de cubos": [
      {
        question: "Factoriza la expresión: x³ + 27",
        options: ["a) (x + 3)(x² - 3x + 9)", "b) (x + 3)³", "c) (x + 3)(x² + 3x + 9)", "d) (x - 3)(x² + 3x + 9)"],
        answer: "a) (x + 3)(x² - 3x + 9)",
        explanation: "a³ + b³ = (a + b)(a² - ab + b²). Con a = x, b = 3: (x + 3)(x² - 3x + 9)"
      }
    ],
    "Áreas de figuras planas": [
      {
        question: "Un terreno rectangular mide 25 m de largo y 18 m de ancho. ¿Cuál es su área?",
        options: ["a) 450 m²", "b) 86 m²", "c) 43 m²", "d) 900 m²"],
        answer: "a) 450 m²",
        explanation: "Área = largo × ancho = 25 × 18 = 450 m²"
      }
    ],
    "Volúmenes de sólidos básicos": [
      {
        question: "Una caja cúbica tiene arista de 5 cm. ¿Cuál es su volumen?",
        options: ["a) 125 cm³", "b) 25 cm³", "c) 75 cm³", "d) 100 cm³"],
        answer: "a) 125 cm³",
        explanation: "V = arista³ = 5³ = 125 cm³"
      }
    ],
    "Interpretación de gráficas": [
      {
        question: "En una gráfica, si una función pasa por los puntos (0,2) y (4,10), ¿cuál es su pendiente?",
        options: ["a) 2", "b) 3", "c) 4", "d) 8"],
        answer: "a) 2",
        explanation: "m = (10-2)/(4-0) = 8/4 = 2"
      }
    ],
    "Ecuación de la recta": [
      {
        question: "La ecuación de la recta que pasa por (2,3) con pendiente 4 es:",
        options: ["a) y = 4x - 5", "b) y = 4x + 3", "c) y = 4x - 3", "d) y = 4x + 5"],
        answer: "a) y = 4x - 5",
        explanation: "y - 3 = 4(x - 2) → y = 4x - 8 + 3 = 4x - 5"
      }
    ],
    "Inecuaciones lineales": [
      {
        question: "Resuelve la inecuación: 3x - 7 > 2",
        options: ["a) x > 3", "b) x > 9", "c) x < 3", "d) x > -5"],
        answer: "a) x > 3",
        explanation: "3x - 7 > 2 → 3x > 9 → x > 3"
      }
    ],
    "Problemas de edades": [
      {
        question: "Juan tiene 8 años menos que María. Si dentro de 5 años la suma de sus edades será 34 años, ¿cuántos años tiene Juan actualmente?",
        options: ["a) 10 años", "b) 12 años", "c) 8 años", "d) 14 años"],
        answer: "c) 8 años",
        explanation: "Sea x la edad de Juan. María tiene x+8. En 5 años: (x+5) + (x+8+5) = 34 → 2x + 18 = 34 → x = 8"
      }
    ],
    "Operaciones con paréntesis y corchetes": [
      {
        question: "Calcula: 3[2(5-3) + 4] - 2",
        options: ["a) 22", "b) 20", "c) 18", "d) 24"],
        answer: "a) 22",
        explanation: "3[2(2) + 4] - 2 = 3[4 + 4] - 2 = 3[8] - 2 = 24 - 2 = 22"
      }
    ],
    "Razonamiento matemático": [
      {
        question: "En una secuencia: 5, 8, 11, 14, 17... ¿Cuál es el término número 15?",
        options: ["a) 47", "b) 50", "c) 44", "d) 53"],
        answer: "a) 47",
        explanation: "Progresión aritmética con a₁=5 y d=3. Término 15: a₁₅ = 5 + (15-1)×3 = 5 + 42 = 47"
      }
    ]
  };

  const generateQuestions = () => {
    if (selectedTopics.length === 0) {
      alert('Por favor selecciona al menos un tema');
      return;
    }

    const questions = [];
    selectedTopics.forEach(topic => {
      const topicQuestions = questionBank[topic] || [];
      if (topicQuestions.length > 0) {
        questions.push(...topicQuestions.map(q => ({...q, topic})));
      }
    });

    setGeneratedQuestions(questions.slice(0, numQuestions));
    setUserAnswers({});
    setExamFinished(false);
    setShowAnswers(false);
    setScore(0);
  };

  const toggleTopic = (topic) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const selectAllTopics = (category) => {
    const categoryTopics = topics.find(t => t.category === category)?.items || [];
    const allSelected = categoryTopics.every(topic => selectedTopics.includes(topic));
    
    if (allSelected) {
      setSelectedTopics(prev => prev.filter(topic => !categoryTopics.includes(topic)));
    } else {
      setSelectedTopics(prev => [...new Set([...prev, ...categoryTopics])]);
    }
  };

  const handleAnswerSelect = (questionIndex, answer) => {
    if (!examFinished) {
      setUserAnswers(prev => ({
        ...prev,
        [questionIndex]: answer
      }));
    }
  };

  const finishExam = () => {
    let correctAnswers = 0;
    generatedQuestions.forEach((question, index) => {
      if (userAnswers[index] === question.answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setExamFinished(true);
    setShowAnswers(true);
  };

  const startExamMode = () => {
    if (selectedTopics.length === 0) {
      alert('Por favor selecciona al menos un tema antes de comenzar el examen');
      return;
    }
    generateQuestions();
    setExamMode(true);
    setShowAnswers(false);
    setExamFinished(false);
  };

  const exitExamMode = () => {
    setExamMode(false);
    setExamFinished(false);
    setShowAnswers(false);
    setUserAnswers({});
  };

  const exportQuestions = () => {
    const content = generatedQuestions.map((q, i) => 
      `${i + 1}. ${q.question}\n${q.options.join('\n')}\n${showAnswers ? `Respuesta: ${q.answer}\n${q.explanation}\n` : ''}\n`
    ).join('\n');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'evaluacion_matematicas_usac.txt';
    a.click();
  };

  const getScoreColor = () => {
    const percentage = (score / generatedQuestions.length) * 100;
    if (percentage >= 80) return 'score-excellent';
    if (percentage >= 60) return 'score-good';
    return 'score-poor';
  };

  const getScoreMessage = () => {
    const percentage = (score / generatedQuestions.length) * 100;
    if (percentage >= 80) return '¡Excelente trabajo!';
    if (percentage >= 60) return 'Buen trabajo, pero puedes mejorar';
    return 'Sigue practicando';
  };

  return (
    <div className="app-container">
      <div className="container">
        <div className="card">
          <h1 className="title">
            🧮 Generador de Evaluaciones - Matemáticas USAC
          </h1>
          <p className="subtitle">
            Crea evaluaciones personalizadas para tu preparación
          </p>

          {!examMode ? (
            <div className="grid-2">
              <div>
                <h2>📚 Selecciona los Temas</h2>
                <div className="topics-container">
                  {topics.map(category => (
                    <div key={category.category} className="topic-category">
                      <div className="topic-header">
                        <h3 className="category-title">{category.category}</h3>
                        <button
                          onClick={() => selectAllTopics(category.category)}
                          className="select-all-btn"
                        >
                          {category.items.every(item => selectedTopics.includes(item)) ? 'Deseleccionar' : 'Seleccionar'} Todo
                        </button>
                      </div>
                      
                      <div className="topic-items">
                        {category.items.map(topic => (
                          <label key={topic} className="topic-item">
                            <input
                              type="checkbox"
                              checked={selectedTopics.includes(topic)}
                              onChange={() => toggleTopic(topic)}
                              className="topic-checkbox"
                            />
                            <span className="topic-text">{topic}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div>
                  <label className="form-label">Número de Preguntas</label>
                  <select 
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                    className="form-select"
                  >
                    <option value={10}>10 preguntas</option>
                    <option value={20}>20 preguntas</option>
                    <option value={30}>30 preguntas</option>
                  </select>
                </div>

                <div className="summary-card">
                  <h3 className="summary-title">Resumen de selección</h3>
                  <p className="summary-text">Temas seleccionados: {selectedTopics.length}</p>
                  <p className="summary-text">Total de preguntas: {numQuestions}</p>
                </div>

                <button onClick={startExamMode} className="btn btn-success">
                  <Play size={18} />
                  <span>Comenzar Examen</span>
                </button>
                
                <button onClick={generateQuestions} className="btn btn-primary">
                  <RefreshCw size={18} />
                  <span>Generar Vista Previa</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="exam-mode">
              <div className="exam-header">
                <h2 className="exam-title">📝 Examen de Matemáticas</h2>
                <div className="exam-controls">
                  <span className="progress-text">
                    Progreso: {Object.keys(userAnswers).length}/{generatedQuestions.length}
                  </span>
                  <button onClick={exitExamMode} className="btn btn-danger">
                    Salir del Examen
                  </button>
                </div>
              </div>

              <div className="questions-container">
                {generatedQuestions.map((question, index) => (
                  <div key={index} className="question-card">
                    <div className="question-header">
                      <h3 className="question-text">{index + 1}. {question.question}</h3>
                      <span className="topic-badge">{question.topic}</span>
                    </div>
                    
                    <div className="options-container">
                      {question.options.map((option, optIndex) => (
                        <label key={optIndex} className="option-label">
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={option}
                            checked={userAnswers[index] === option}
                            onChange={() => handleAnswerSelect(index, option)}
                            disabled={examFinished}
                          />
                          <span className={
                            examFinished && option === question.answer ? 'option-correct' : 
                            examFinished && userAnswers[index] === option ? 'option-incorrect' : ''
                          }>
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>

                    {examFinished && showAnswers && (
                      <div className="answer-feedback">
                        <p className="correct-answer-text">Respuesta correcta: {question.answer}</p>
                        <p className="explanation-text">{question.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="exam-footer">
                <button
                  onClick={finishExam}
                  disabled={examFinished}
                  className="btn btn-success"
                >
                  <CheckSquare size={18} />
                  <span>Finalizar Prueba</span>
                </button>

                {examFinished && (
                  <div className="score-container">
                    <div className={`score-display ${getScoreColor()}`}>
                      Puntuación: {score}/{generatedQuestions.length}
                    </div>
                    <div className="score-message">{getScoreMessage()}</div>
                  </div>
                )}

                <button onClick={exportQuestions} className="btn btn-primary">
                  <Download size={18} />
                  <span>Exportar</span>
                </button>
              </div>
            </div>
          )}

          {!examMode && generatedQuestions.length > 0 && (
            <div className="preview-section">
              <div className="preview-header">
                <h2 className="preview-title">Vista Previa de Preguntas</h2>
                <div className="preview-controls">
                  <button
                    onClick={() => setShowAnswers(!showAnswers)}
                    className="btn btn-primary"
                  >
                    <Award size={16} />
                    <span>{showAnswers ? 'Ocultar Respuestas' : 'Mostrar Respuestas'}</span>
                  </button>
                  <button onClick={exportQuestions} className="btn btn-primary">
                    <Download size={16} />
                    <span>Exportar</span>
                  </button>
                </div>
              </div>

              <div className="preview-questions">
                {generatedQuestions.map((question, index) => (
                  <div key={index} className="question-card">
                    <h3 className="question-text">{index + 1}. {question.question}</h3>
                    <span className="topic-badge">{question.topic}</span>
                    
                    <div className="options-preview">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className="option-preview">{option}</div>
                      ))}
                    </div>

                    {showAnswers && (
                      <div className="answer-feedback">
                        <p className="correct-answer-text">Respuesta: {question.answer}</p>
                        <p className="explanation-text">{question.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MathEvaluationGenerator;