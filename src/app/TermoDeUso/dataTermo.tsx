import { SectionItem } from "./types";

export  const privacySections: SectionItem[] = [
    {
      title: "1. Informações Gerais",
      paragraphs: [
        "O Pro Training é uma plataforma digital dedicada ao gerenciamento de treinos e acompanhamento fitness. Respeitamos sua privacidade e estamos comprometidos em proteger seus dados pessoais de acordo com as melhores práticas de segurança e a legislação vigente.",
      ],
    },
    {
      title: "2. Responsável pelo Tratamento dos Dados",
      jsx: (
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <p className="mb-2">
            <strong>Controlador dos Dados:</strong> Pro Training
          </p>
          <p className="mb-2">
            <strong>Encarregado de Proteção de Dados (DPO):</strong> dpo@protraining.com.br
          </p>
          <p>
            <strong>Contato para exercício de direitos:</strong> privacidade@protraining.com.br
          </p>
        </div>
      ),
    },
    {
      title: "3. Dados Pessoais Coletados",
      paragraphs: ["Coletamos as seguintes categorias de dados pessoais:"],
      bullets: [
        <span key="id"><strong>Dados de Identificação:</strong> Nome completo, e-mail, telefone, data de nascimento</span>,
        <span key="fis"><strong>Dados Físicos:</strong> Peso, altura, medidas corporais, limitações físicas</span>,
        <span key="tre"><strong>Dados de Treino:</strong> Exercícios realizados, cargas utilizadas, tempo de treino, frequência</span>,
        <span key="nav"><strong>Dados de Navegação:</strong> Endereço IP, cookies, histórico de navegação na plataforma</span>,
        <span key="loc"><strong>Dados de Localização:</strong> Localização aproximada (apenas se autorizada)</span>,
      ],
    },
    {
      title: "4. Finalidades do Tratamento",
      paragraphs: ["Seus dados pessoais são tratados para as seguintes finalidades:"],
      bullets: [
        "Criação e gerenciamento de sua conta na plataforma",
        "Personalização de treinos e planos de exercícios",
        "Acompanhamento de evolução e progresso físico",
        "Comunicação sobre atualizações e novidades da plataforma",
        "Suporte técnico e atendimento ao cliente",
        "Cumprimento de obrigações legais e regulatórias",
        "Melhoria dos serviços oferecidos",
      ],
    },
    {
      title: "5. Base Legal para o Tratamento",
      paragraphs: ["O tratamento dos seus dados pessoais fundamenta-se nas seguintes bases legais:"],
      bullets: [
        <span key="con"><strong>Consentimento:</strong> Para dados sensíveis relacionados à saúde e condicionamento físico</span>,
        <span key="exe"><strong>Execução de Contrato:</strong> Para prestação dos serviços contratados</span>,
        <span key="int"><strong>Interesse Legítimo:</strong> Para melhorias na plataforma e comunicação</span>,
        <span key="leg"><strong>Cumprimento de Obrigação Legal:</strong> Quando exigido por lei</span>,
      ],
    },
    {
      title: "6. Compartilhamento de Dados",
      paragraphs: ["Seus dados pessoais podem ser compartilhados nas seguintes situações:"],
      bullets: [
        "Com prestadores de serviços terceirizados (processamento de pagamentos, hospedagem)",
        "Com autoridades competentes, quando exigido por lei",
        "Em caso de fusão, aquisição ou venda da empresa",
      ],
      note: "Importante: Nunca vendemos seus dados pessoais para terceiros para fins comerciais.",
    },
    {
      title: "7. Segurança dos Dados",
      paragraphs: ["Implementamos medidas técnicas e organizacionais apropriadas para proteger seus dados pessoais:"],
      bullets: [
        "Criptografia de dados em trânsito e em repouso",
        "Controle de acesso baseado em funções",
        "Monitoramento contínuo de segurança",
        "Treinamento regular da equipe sobre proteção de dados",
        "Backups seguros e regulares",
      ],
    },
    {
      title: "8. Retenção de Dados",
      paragraphs: ["Mantemos seus dados pessoais pelo tempo necessário para:"],
      bullets: [
        "Prestação dos serviços: Durante a vigência da conta ativa",
        "Dados de treino: Até 5 anos após o encerramento da conta",
        "Dados financeiros: Conforme exigido pela legislação fiscal",
        "Dados de comunicação: Até 2 anos após o último contato",
      ],
    },
    {
      title: "9. Seus Direitos como Titular dos Dados",
      paragraphs: ["De acordo com a LGPD, você possui os seguintes direitos:"],
      bullets: [
        <span key="acc"><strong>Confirmação e Acesso:</strong> Saber se tratamos seus dados e acessá-los</span>,
        <span key="cor"><strong>Correção:</strong> Corrigir dados incompletos, inexatos ou desatualizados</span>,
        <span key="ano"><strong>Anonimização ou Eliminação:</strong> Anonimizar ou eliminar dados desnecessários</span>,
        <span key="por"><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</span>,
        <span key="inf"><strong>Informação:</strong> Saber com quem compartilhamos seus dados</span>,
        <span key="rev"><strong>Revogação do Consentimento:</strong> Retirar seu consentimento a qualquer momento</span>,
        <span key="opo"><strong>Oposição:</strong> Opor-se ao tratamento em certas situações</span>,
      ],
    },
    {
      title: "10. Cookies e Tecnologias Similares",
      paragraphs: ["Utilizamos cookies e tecnologias similares para:"],
      bullets: [
        "Manter você logado na plataforma",
        "Lembrar suas preferências",
        "Analisar o uso da plataforma",
        "Personalizar sua experiência",
      ],
      note: "Você pode gerenciar suas preferências de cookies nas configurações do seu navegador.",
    },
    {
      title: "11. Alterações na Política",
      paragraphs: [
        "Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos sobre mudanças significativas por e-mail ou através da plataforma.",
      ],
    },
  ];

  // --- Dados (TERMOS) ---
  export const termsSections: SectionItem[] = [
    {
      title: "1. Aceitação dos Termos",
      paragraphs: [
        "Ao acessar e usar o Pro Training, você aceita e concorda em ficar vinculado aos termos e condições deste acordo. Se você não concordar com qualquer parte destes termos, não deve usar nossos serviços.",
      ],
    },
    {
      title: "2. Descrição dos Serviços",
      paragraphs: ["O Pro Training é uma plataforma digital que oferece:"],
      bullets: [
        "Sistema de gerenciamento de treinos personalizados",
        "Acompanhamento de progresso e evolução física",
        "Biblioteca de exercícios e técnicas",
        "Ferramentas de planejamento e organização",
        "Recursos de comunicação e suporte",
      ],
    },
    {
      title: "3. Cadastro e Conta do Usuário",
      paragraphs: ["3.1 Elegibilidade: Para usar nossos serviços, você deve ter pelo menos 18 anos ou ter autorização dos responsáveis legais."],
      bullets: [
        "Você deve fornecer informações precisas e completas",
        "É sua responsabilidade manter as informações atualizadas",
        "Você é responsável pela segurança de sua senha",
        "Não compartilhe suas credenciais com terceiros",
      ],
    },
    {
      title: "4. Uso Aceitável",
      paragraphs: ["Ao usar o Pro Training, você concorda em:"],
      bullets: [
        "Usar os serviços apenas para fins legais e apropriados",
        "Não violar direitos de terceiros",
        "Não transmitir conteúdo ilegal, prejudicial ou ofensivo",
        "Não tentar hackear ou comprometer a segurança da plataforma",
        "Não usar a plataforma para fins comerciais não autorizados",
      ],
    },
    {
      title: "5. Propriedade Intelectual",
      paragraphs: [
        "O Pro Training e todo seu conteúdo, incluindo mas não limitado a:",
      ],
      bullets: [
        "Software, código-fonte e algoritmos",
        "Textos, gráficos, logos e imagens",
        "Vídeos demonstrativos e conteúdo educacional",
        "Qualquer outro conteúdo disponibilizado pela plataforma",
      ],
      note:
        "Todo o conteúdo é protegido por direitos autorais e demais leis de propriedade intelectual. Você não pode copiar, modificar, distribuir ou explorar comercialmente sem autorização prévia.",
    },
    {
      title: "6. Isenção de Responsabilidade",
      paragraphs: [
        "O Pro Training não substitui orientação profissional médica ou de educação física. Recomendamos que você consulte profissionais qualificados antes de iniciar qualquer programa de treino.",
        "O uso da plataforma é de responsabilidade exclusiva do usuário. Não nos responsabilizamos por lesões, danos físicos ou prejuízos decorrentes do uso incorreto das informações fornecidas.",
      ],
    },
    {
      title: "7. Limitação de Responsabilidade",
      paragraphs: [
        "Em nenhuma circunstância o Pro Training será responsável por danos diretos, indiretos, incidentais ou consequenciais resultantes do uso ou incapacidade de uso da plataforma.",
      ],
    },
    {
      title: "8. Modificações dos Termos",
      paragraphs: [
        "Podemos atualizar estes Termos periodicamente. Caso ocorram mudanças significativas, notificaremos você por e-mail ou através de aviso dentro da plataforma.",
      ],
    },
    {
      title: "9. Disposições Gerais",
      bullets: [
        "Estes Termos são regidos pelas leis brasileiras",
        "O foro competente para dirimir conflitos é o da comarca de São Paulo/SP",
        "A nulidade de alguma cláusula não invalida o restante do acordo",
      ],
    },
    {
      title: "10. Contato",
      paragraphs: [
        "Para dúvidas sobre estes Termos de Uso, entre em contato: \nE-mail: suporte@protraining.com.br",
      ],
    },
  ];
