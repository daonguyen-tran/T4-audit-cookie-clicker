import { useEffect, useState } from "react";

export enum Ending {
  success,
  lose,
}

interface Responses {
  reponse1: Response;
  response2: Response;
}

interface Question {
  id: number;
  text: string;
  responses: Responses;
}

interface Response {
  id: number;
  text: string;
  flag: boolean;
}

interface DialoguesProps {
  onEnd: (result: Ending) => void;
}

export default function Dialogues({ onEnd }: DialoguesProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [jauge, setJauge] = useState(0);
  const [finished, setFinished] = useState<null | Ending>(null);

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      text: "Bonjour. Je suis Jake TYRAAAA et je suis ici pour analyser le fonctionnement du service RH. Avez-vous constaté des ralentissements ou dysfonctionnements ces dernières semaines ?",
      responses: {
        reponse1: { id: 1, text: "Non, tout roule.", flag: true },
        response2: { id: 2, text: "Il y a eu des soucis, mais…", flag: false },
      },
    },
    {
      id: 2,
      text: "C’est curieux, nos données montrent des retards inhabituels. Êtes-vous sûr ?",
      responses: {
        reponse1: { id: 3, text: "Je vous dis que tout va bien", flag: true },
        response2: { id: 4, text: "Je ne peux pas en parler.", flag: true },
      },
    },
    {
      id: 3,
      text: "Je comprends. Mais je vous rappelle que je ne suis pas là pour juger, ni pour incriminer. L’audit interne n’appartient pas à votre direction. Je travaille pour l’université, pas pour votre supérieur.",
      responses: {
        reponse1: {
          id: 5,
          text: "Ce n’est pas si grave. On a géré.",
          flag: true,
        },
        response2: {
          id: 6,
          text: "Il y a eu un bug. Mais j’ai reçu l’ordre de ne rien faire.",
          flag: false,
        },
      },
    },
    {
      id: 4,
      text: "Merci de me dire cela. Vous savez, cacher un dysfonctionnement peut sembler plus simple… Mais quand on produit beaucoup avec un système fragile, le risque devient systémique. Un jour ou l’autre, le bug éclate… et tout s’écroule.",
      responses: {
        reponse1: {
          id: 7,
          text: "Je comprends… mais je ne veux pas perdre mon poste.",
          flag: true,
        },
        response2: {
          id: 8,
          text: "Je vois ce que vous voulez dire.",
          flag: false,
        },
      },
    },
  ]);

  useEffect(() => {
    if (jauge == questions.length) {
      setFinished(Ending.lose);
      //onEnd(Ending.lose);
    }
  }, [jauge, onEnd]);

  const handleResponse = (response: Response) => {
    if (response.flag) {
      setJauge((prev) => prev + 1);

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        setFinished(Ending.lose);
      }
    } else {
      setFinished(Ending.success);
    }
  };

  if (finished === Ending.success) {
    return (
      <div className="bg-green-100 p-6 rounded shadow max-w-xl mx-auto mt-10 border text-green-800">
        <h2 className="text-xl font-bold mb-2">
          ✅ Vous avez fait le bon choix
        </h2>
        <p>
          Grâce à votre coopération avec l'audit, les problèmes pourront être
          résolus. Vous pouvez continuer à jouer.
        </p>
        <button onClick={() => onEnd(Ending.success)}>Quitter</button>
      </div>
    );
  }

  if (finished === Ending.lose) {
    return (
      <div className="bg-red-100 p-6 rounded shadow max-w-xl mx-auto mt-10 border text-red-800">
        <h2 className="text-xl font-bold mb-2">❌ Fin du jeu</h2>
        <p>
          Très bien. Je prends note de votre refus de coopérer. Lorsque les
          signaux sont ignorés et que les anomalies sont délibérément
          dissimulées, je suis tenu d’émettre un rapport d’alerte prioritaire
          auprès du conseil d'administration. Ce n’est pas un simple
          compte-rendu. C’est ce qu’on appelle un redflag : un signal fort qu’un
          risque majeur est en train de se développer. Il ne s’agit plus
          seulement d’un bug. Il s’agit désormais d’un défaut de gouvernance. Ce
          type de situation peut entraîner une réorganisation du service, une
          suspension des responsables (licenciement), voire une intervention
          directe du rectorat.
        </p>
        <button onClick={() => onEnd(Ending.lose)}>Quitter</button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className=" p-6 rounded shadow max-w-xl mx-auto mt-10 border">
      <p className="text-lg mb-4">{currentQuestion.text}</p>
      <div className="space-y-2">
        <button
          onClick={() => handleResponse(currentQuestion.responses.reponse1)}
          className="block w-full text-left bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {currentQuestion.responses.reponse1.text}
        </button>

        <button
          onClick={() => handleResponse(currentQuestion.responses.response2)}
          className="block w-full text-left bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {currentQuestion.responses.response2.text}
        </button>
      </div>
    </div>
  );
}
