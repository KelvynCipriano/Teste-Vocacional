document.addEventListener('DOMContentLoaded', () => {
    const quizForm = document.getElementById('quizForm');
    const submitBtn = document.getElementById('submitBtn');
    const resultDiv = document.getElementById('result');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');

    // --- VERSÃO FINAL COM A PERGUNTA 8 ATUALIZADA ---
    const questions = [
        {
            question: "1. Em um trabalho de grupo, você prefere...",
            options: {
                a: "Ser o líder: organizar as tarefas de cada um, definir os prazos e garantir que o projeto seja entregue.",
                b: "Ser o construtor: focar em fazer a parte prática, seja a pesquisa, a montagem dos slides ou a criação de algo para a apresentação."
            }
        },
        {
            question: "2. Seu celular quebra. O que você faz primeiro?",
            options: {
                a: "Organizo a solução: pesquiso as melhores assistências técnicas, comparo preços e planejo a melhor forma de consertar.",
                b: "Tento resolver sozinho: procuro tutoriais no YouTube, abro as configurações e tento descobrir a causa do problema passo a passo."
            }
        },
        {
            question: "3. Na feira de ciências da escola, qual seria o seu projeto ideal?",
            options: {
                a: "A organização do evento: criar o cronograma, definir a localização de cada grupo e gerenciar a apresentação geral.",
                b: "Um projeto complexo: construir um robô, programar uma demonstração interativa ou montar um experimento que precise de precisão técnica."
            }
        },
        {
            question: "4. O que te dá mais satisfação?",
            options: {
                a: "Liderar uma equipe e alcançar um objetivo juntos, como vencer uma gincana ou organizar um evento de sucesso.",
                b: "Passar horas trabalhando em algo e, no final, ver aquilo que você construiu (um programa, um objeto, um texto) funcionando perfeitamente."
            }
        },
        {
            question: "5. Imagine que você tem uma coleção de figurinhas ou cartas. O que você mais gosta de fazer?",
            options: {
                a: "Organizar tudo em pastas e caixas, e principalmente, conversar e trocar as repetidas com seus amigos para completar a coleção.",
                b: "Abrir o computador ou celular e criar uma lista para marcar exatamente quais você tem e quais faltam, controlando tudo digitalmente."
            }
        },
        {
            question: "6. Você tem uma tarefa muito chata e repetitiva para fazer. Qual sua reação?",
            options: {
                a: "Crio um método ou um cronograma para fazer a tarefa de forma mais eficiente e terminar logo.",
                b: "Tento encontrar um jeito de automatizar a tarefa usando um aplicativo, uma fórmula ou um programa simples."
            }
        },
        {
            question: "7. Qual estilo de aula você prefere?",
            options: {
                a: "Aulas com debates, apresentações em grupo e discussões sobre estratégias e casos reais.",
                b: "Aulas práticas, com passo a passo, onde você pode construir algo, testar e ver o resultado na hora."
            }
        },
        { // PERGUNTA 8 (NOVA VERSÃO FINAL)
            question: "8. Você tem uma tarde livre e sem lição de casa. O que parece mais divertido?",
            options: {
                a: "Chamar alguns amigos para começar a planejar algo, como um novo time para um campeonato, um evento ou um projeto para a turma.",
                b: "Ficar no seu computador ou celular para aprender a fazer algo novo, como editar um vídeo, criar uma imagem ou tentar programar algo simples."
            }
        },
        { 
            question: "9. Sua turma recebe um trabalho grande e complicado. Qual é a sua abordagem?",
            options: {
                a: "Reúno um grupo, organizo um brainstorm de ideias, divido o trabalho em partes e defino quem faz o quê, focando na entrega final.",
                b: "Prefiro mergulhar na parte mais difícil e técnica do trabalho, pesquisando a fundo e construindo a solução para o problema central."
            }
        },
        {
            question: "10. O que te deixa mais frustrado?",
            options: {
                a: "Desorganização: quando um plano dá errado porque as pessoas não se comunicaram ou não seguiram o combinado.",
                b: "Falha técnica: quando um sistema, programa ou aparelho para de funcionar por causa de um bug ou erro lógico."
            }
        },
        {
            question: "11. No futuro, você se imagina como a pessoa que...",
            options: {
                a: "Toma as decisões: define as metas de um projeto, gerencia o orçamento e lidera a equipe para o sucesso.",
                b: "Cria a solução: desenvolve o produto principal, programa o aplicativo ou constrói o sistema que a equipe vai usar."
            }
        }
    ];

    function loadQuiz() {
        quizForm.innerHTML = '';
        questions.forEach((q, index) => {
            const questionBlock = document.createElement('div');
            questionBlock.className = 'question-block';
            
            const questionText = document.createElement('p');
            questionText.className = 'question-text';
            questionText.innerText = q.question;
            questionBlock.appendChild(questionText);

            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'options-container';

            for (const key in q.options) {
                const optionLabel = document.createElement('label');
                optionLabel.className = 'option';

                const radioInput = document.createElement('input');
                radioInput.type = 'radio';
                radioInput.name = `q${index}`;
                radioInput.value = key;
                
                const optionText = document.createElement('span');
                optionText.innerText = q.options[key];

                optionLabel.appendChild(radioInput);
                optionLabel.appendChild(optionText);
                
                optionsContainer.appendChild(optionLabel);
            }
            
            questionBlock.appendChild(optionsContainer);
            quizForm.appendChild(questionBlock);
        });
    }

    submitBtn.addEventListener('click', () => {
        let scoreA = 0;
        let scoreB = 0;

        const answeredQuestions = quizForm.querySelectorAll('input[type="radio"]:checked');

        if (answeredQuestions.length < questions.length) {
            alert('Por favor, responda a todas as perguntas antes de ver o resultado.');
            return;
        }

        answeredQuestions.forEach(input => {
            if (input.value === 'a') {
                scoreA++;
            } else if (input.value === 'b') {
                scoreB++;
            }
        });

        if (scoreA > scoreB) {
            resultTitle.innerText = 'Seu perfil se alinha mais com Administração!';
            resultText.innerText = 'Você tem uma inclinação para organizar, liderar, planejar e trabalhar com pessoas para atingir objetivos. Habilidades de comunicação e visão estratégica são seus pontos fortes.';
        } else if (scoreB > scoreA) {
            resultTitle.innerText = 'Seu perfil se alinha mais com Desenvolvimento de Sistemas!';
            resultText.innerText = 'Você demonstra afinidade com lógica, tecnologia e a resolução de problemas complexos. Gosta de criar, construir e entender como as coisas funcionam por dentro.';
        } else {
            resultTitle.innerText = 'Seu perfil é Equilibrado!';
            resultText.innerText = 'Você é uma pessoa versátil, com interesses e habilidades tanto na área de gestão quanto na de tecnologia. Isso é ótimo e abre muitas portas, como em cargos de gestão de projetos de TI ou análise de negócios.';
        }

        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    });
    
    loadQuiz();
});