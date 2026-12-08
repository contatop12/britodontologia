import { BRAND } from "./business.ts";

export function privacyHtml(siteName: string, updated: string): string {
  return `
<p><em>Última atualização: ${updated}</em></p>
<p>A sua privacidade é importante para nós. É política da ${siteName} respeitar a sua privacidade em relação a qualquer informação que possamos coletar neste site e em outros sites que possuímos e operamos, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).</p>
<h2>Quais dados coletamos</h2>
<p>Solicitamos informações pessoais apenas quando realmente precisamos delas para prestar um serviço. No formulário de agendamento coletamos nome, telefone/WhatsApp, e-mail (opcional), unidade de preferência, serviço de interesse e a mensagem que você escrever. Também podemos coletar dados de navegação (como páginas visitadas, tipo de dispositivo e origem do acesso) por meio de cookies e ferramentas de análise.</p>
<h2>Para que usamos os dados</h2>
<ul>
<li>Entrar em contato para agendar consultas e responder às suas dúvidas;</li>
<li>Melhorar o site, os conteúdos e a experiência de navegação;</li>
<li>Medir o desempenho das nossas campanhas de comunicação.</li>
</ul>
<p>Fazemos isso por meios justos e legais, com o seu conhecimento e consentimento. Não vendemos dados pessoais e não os compartilhamos publicamente ou com terceiros, exceto com fornecedores que nos ajudam a operar o site e o atendimento (como hospedagem, ferramentas de análise e WhatsApp), ou quando exigido por lei.</p>
<h2>Por quanto tempo guardamos</h2>
<p>Mantemos as informações apenas pelo tempo necessário para prestar o serviço solicitado ou cumprir obrigações legais. Enquanto armazenados, protegemos os dados com meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>
<h2>Cookies</h2>
<p>Usamos cookies para entender como o site é utilizado e melhorar a experiência. A medição começa quando você entra no site. Se você tocar em “Não quero” no aviso de cookies, a medição é interrompida, os cookies de medição são apagados e as ferramentas de medição não são carregadas nas próximas visitas. A escolha fica guardada por 12 meses. Você também pode bloquear ou apagar cookies nas configurações do seu navegador; algumas funcionalidades podem deixar de funcionar como esperado.</p>
<h2>Links externos</h2>
<p>O nosso site pode ter links para sites externos que não são operados por nós (como WhatsApp, Google Maps e redes sociais). Não temos controle sobre o conteúdo e as práticas desses sites e não nos responsabilizamos por suas respectivas políticas de privacidade.</p>
<h2>Seus direitos</h2>
<p>Você pode, a qualquer momento, solicitar a confirmação do tratamento, o acesso, a correção, a anonimização, a portabilidade ou a exclusão dos seus dados, além de revogar o consentimento. Para isso, escreva para <a href="mailto:${BRAND.email}">${BRAND.email}</a>.</p>
<p>Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos prestar alguns dos serviços desejados.</p>
<h2>Compromisso do usuário</h2>
<p>O usuário se compromete a fazer uso adequado dos conteúdos e das informações que a ${siteName} oferece no site e, com caráter enunciativo, mas não limitativo:</p>
<ol type="A">
<li>não se envolver em atividades ilegais ou contrárias à boa-fé e à ordem pública;</li>
<li>não difundir propaganda ou conteúdo de natureza racista, xenofóbica, de jogos de azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
<li>não causar danos aos sistemas físicos (hardware) e lógicos (software) da ${siteName}, de seus fornecedores ou de terceiros, nem introduzir ou disseminar vírus ou quaisquer outros sistemas capazes de causar esses danos.</li>
</ol>
<h2>Mais informações</h2>
<p>O uso continuado do nosso site será considerado como aceitação das nossas práticas de privacidade e de tratamento de informações pessoais. Em caso de dúvida sobre como lidamos com dados de usuários e informações pessoais, entre em contato conosco.</p>`;
}

export function termsHtml(siteName: string, domain: string, updated: string): string {
  return `
<p><em>Última atualização: ${updated}</em></p>
<h2>1. Termos</h2>
<p>Ao acessar o site ${siteName} (${domain}), você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e reconhece que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum destes termos, está proibido de usar ou acessar este site. Os materiais contidos neste site são protegidos pelas leis de direitos autorais e marcas comerciais aplicáveis.</p>
<h2>2. Uso de licença</h2>
<p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) do site ${siteName}, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:</p>
<ul>
<li>modificar ou copiar os materiais;</li>
<li>usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
<li>tentar descompilar ou fazer engenharia reversa de qualquer software contido no site;</li>
<li>remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
<li>transferir os materiais para outra pessoa ou espelhar os materiais em qualquer outro servidor.</li>
</ul>
<p>Esta licença será automaticamente rescindida se você violar alguma dessas restrições e poderá ser rescindida pela ${siteName} a qualquer momento. Ao encerrar a visualização desses materiais ou após o término desta licença, você deve apagar todos os materiais baixados em sua posse, em formato eletrônico ou impresso.</p>
<h2>3. Isenção de responsabilidade</h2>
<p>Os materiais do site da ${siteName} são fornecidos "como estão". A ${siteName} não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.</p>
<p>As informações deste site têm caráter informativo e não substituem a avaliação presencial de um cirurgião-dentista. Indicações, prazos e resultados de tratamento variam de acordo com cada paciente.</p>
<h2>4. Limitações</h2>
<p>Em nenhum caso a ${siteName} ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro, ou devido à interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais do site, mesmo que a ${siteName} ou um representante autorizado tenha sido notificado, oralmente ou por escrito, da possibilidade de tais danos.</p>
<h2>5. Precisão dos materiais</h2>
<p>Os materiais exibidos no site podem incluir erros técnicos, tipográficos ou fotográficos. A ${siteName} não garante que qualquer material do site seja preciso, completo ou atual e pode alterá-los a qualquer momento, sem aviso prévio.</p>
<h2>6. Links</h2>
<p>A ${siteName} não analisou todos os sites vinculados ao seu site e não é responsável pelo conteúdo de nenhum site vinculado. A inclusão de qualquer link não implica endosso. O uso de qualquer site vinculado é por conta e risco do usuário.</p>
<h2>Modificações</h2>
<p>A ${siteName} pode revisar estes termos de serviço a qualquer momento, sem aviso prévio. Ao usar este site, você concorda em ficar vinculado à versão atual destes termos.</p>
<h2>Lei aplicável</h2>
<p>Estes termos e condições são regidos e interpretados de acordo com as leis da República Federativa do Brasil, e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais do Estado de Minas Gerais.</p>`;
}
