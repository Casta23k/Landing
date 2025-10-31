import Link from "next/link"

export default function Privacy() {
  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl text-primary hover:opacity-80 transition">
            DevConsulta
          </Link>
          <Link href="/" className="text-sm text-foreground hover:text-primary transition">
            Volver al inicio
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        <h1 className="text-4xl font-bold text-foreground mb-8">Aviso de Privacidad</h1>

        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
          {/* Responsable */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              1. Identidad y Domicilio del Responsable del Tratamiento
            </h2>
            <p>
              <strong>Responsable:</strong> Jorge Antonio Castañón Uitz
            </p>
            <p>
              <strong>Razón Social:</strong> Consultoría en Desarrollo de Software
            </p>
            <p>
              <strong>Correo Electrónico de Contacto:</strong>{" "}
              <a href="Castanona226@gmail.com" className="text-primary hover:underline">
                Castanona226@gmail.com
              </a>
            </p>
            <p>
              <strong>Teléfono:</strong> 9987087497
            </p>
            <p>
              Para cualquier duda sobre el tratamiento de tus datos personales o para ejercer tus derechos ARCO, puedes
              contactarme a través de los medios mencionados anteriormente.
            </p>
          </section>

          {/* Finalidades */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              2. Finalidades del Tratamiento de Datos Personales
            </h2>

            <h3 className="text-lg font-semibold text-foreground mb-2">2.1 Finalidades Principales</h3>
            <p>
              Los datos personales que proporciones a través del formulario de contacto serán utilizados para las
              siguientes finalidades:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                Responder a tus consultas y comentarios sobre los servicios de consultoría y desarrollo de software
              </li>
              <li>Evaluar tu solicitud de servicios y determinar si podemos ayudarte en tus proyectos</li>
              <li>
                Establecer comunicación directa para discutir tus necesidades tecnológicas y propuestas de solución
              </li>
              <li>
                Mantener un registro de contacto para futuras oportunidades de negocios y actualizaciones sobre
                servicios
              </li>
              <li>Cumplir con obligaciones legales y regulatorias aplicables</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mb-2">2.2 Finalidades Secundarias</h3>
            <p>Además de las finalidades principales, tus datos podrían ser utilizados para:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                Enviar información sobre actualizaciones, promociones o nuevos servicios (solo si has consentido
                expresamente)
              </li>
              <li>Mejorar la calidad de nuestros servicios mediante encuestas de satisfacción y feedback</li>
              <li>Realizar análisis estadísticos que no permitan identificarte directamente</li>
            </ul>
            <p className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <strong>Nota importante:</strong> Antes de utilizar tus datos para finalidades secundarias, te informaré y
              solicitaré tu consentimiento adicional, según lo requerido por la ley de protección de datos.
            </p>
          </section>

          {/* Datos Solicitados */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Datos Personales Solicitados</h2>
            <p>A través del formulario de contacto, solicitamos los siguientes datos:</p>
            <ul className="list-disc pl-6 space-y-1 mb-4">
              <li>
                <strong>Nombre completo</strong> (obligatorio): Para identificarte correctamente
              </li>
              <li>
                <strong>Correo electrónico</strong> (obligatorio): Para contactarte y mantener comunicación
              </li>
              <li>
                <strong>Número de teléfono</strong> (opcional): Para contacto directo si lo deseas
              </li>
              <li>
                <strong>Nombre de la empresa</strong> (opcional): Para contextualizar tu solicitud
              </li>
              <li>
                <strong>Mensaje</strong> (obligatorio): Para entender tus necesidades y proyectos
              </li>
            </ul>
            <p>
              <strong>¿Por qué solicitamos estos datos?</strong> El nombre es necesario para personificar la
              comunicación. El correo electrónico y el mensaje son esenciales para responder a tu consulta. El teléfono
              y el nombre de la empresa nos ayudan a entender mejor tu contexto y ofrecerte soluciones más adecuadas.
            </p>
          </section>

          {/* Derechos ARCO */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              4. Derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO)
            </h2>
            <p>
              Conforme a la ley de protección de datos aplicable, tienes derecho a ejercer los siguientes derechos ARCO:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Acceso:</strong> Puedes solicitar una copia de los datos personales que tenemos registrados
                sobre ti
              </li>
              <li>
                <strong>Rectificación:</strong> Puedes corregir o actualizar cualquier dato incorrecto o incompleto
              </li>
              <li>
                <strong>Cancelación:</strong> Puedes solicitar la eliminación de tus datos cuando ya no sean necesarios
                o cuando retires tu consentimiento
              </li>
              <li>
                <strong>Oposición:</strong> Puedes oponerte al tratamiento de tus datos para finalidades específicas,
                especialmente para comunicaciones comerciales
              </li>
            </ul>
            <p>
              <strong>¿Cómo ejercer tus derechos ARCO?</strong> Para ejercer cualquiera de estos derechos, debes enviar
              una solicitud escrita a:
            </p>
            <div className="bg-card p-4 rounded-lg border border-border my-4">
              <p className="mb-2">
                <strong>Correo electrónico:</strong>{" "}
                <a href="Castanona226@gmail.com" className="text-primary hover:underline">
                  Castanona226@gmail.com
                </a>
              </p>
              <p>
                Incluye en tu solicitud: (1) tu nombre completo, (2) el correo que utilizaste para registrarte, (3) una
                descripción clara del derecho que deseas ejercer, y (4) una copia de un documento de identificación.
              </p>
            </div>
            <p>
              Responderemos a tu solicitud dentro de los 20 días hábiles posteriores a su recepción, conforme a los
              plazos establecidos por la ley.
            </p>
          </section>

          {/* Transferencias */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Transferencia de Datos Personales</h2>
            <p>
              Tus datos personales <strong>no serán transferidos a terceras partes</strong> sin tu consentimiento
              previo, excepto en los siguientes casos permitidos por la ley:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Cuando sea requerido por ley:</strong> Si una autoridad competente requiere los datos para
                investigaciones legales o cumplimiento de obligaciones legales
              </li>
              <li>
                <strong>Proveedores de servicios:</strong> Podemos compartir datos con proveedores técnicos confiables
                (por ejemplo, servicios de correo electrónico, hosting) que actúan bajo nuestras instrucciones y están
                obligados a mantener la confidencialidad
              </li>
              <li>
                <strong>Con tu consentimiento explícito:</strong> Si consientes expresamente una transferencia
                específica
              </li>
            </ul>
            <p>
              Cualquier transferencia de datos a terceros cumplirá con las medidas de seguridad y confidencialidad
              establecidas por la ley de protección de datos.
            </p>
          </section>

          {/* Seguridad */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Medidas de Seguridad</h2>
            <p>
              Implemento medidas técnicas, administrativas y organizativas para proteger tus datos personales contra
              acceso no autorizado, alteración, pérdida o robo, incluyendo:
            </p>
            <ul className="list-disc pl-6 space-y-1 mb-4">
              <li>Encriptación de datos en tránsito mediante protocolo HTTPS</li>
              <li>Almacenamiento seguro en servidores confiables</li>
              <li>Restricción de acceso solo al personal autorizado</li>
              <li>Políticas de contraseña fuerte y autenticación segura</li>
              <li>Auditorías periódicas de seguridad</li>
            </ul>
            <p>
              Sin embargo, ningún sistema de seguridad es completamente infalible. Aunque nos esforzamos por proteger
              tus datos, no podemos garantizar una seguridad absoluta.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Uso de Tecnologías de Rastreo (Cookies)</h2>
            <p>
              Esta plataforma utiliza cookies técnicas esenciales para el funcionamiento de la página web. No utilizamos
              cookies de publicidad o rastreo sin tu consentimiento previo.
            </p>
            <p>Las cookies técnicas se utilizan para:</p>
            <ul className="list-disc pl-6 space-y-1 mb-4">
              <li>Mantener la sesión del usuario</li>
              <li>Recordar preferencias de navegación</li>
              <li>Analizar el uso de la web (datos agregados y anónimos)</li>
            </ul>
          </section>

          {/* Retención */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Periodo de Retención de Datos</h2>
            <p>
              Tus datos personales serán conservados durante el tiempo necesario para cumplir con las finalidades
              indicadas en este aviso de privacidad, de acuerdo a:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Formulario de contacto:</strong> Mientras no solicites su eliminación (máximo 3 años si no hay
                interacción)
              </li>
              <li>
                <strong>Para fines contractuales:</strong> Durante la vigencia del contrato y hasta 5 años después para
                cumplimiento de obligaciones legales
              </li>
              <li>
                <strong>Datos de comunicación:</strong> Mientras mantengas contacto o comunicación con nosotros
              </li>
            </ul>
            <p>
              Después de estos periodos, los datos serán eliminados de forma segura, a menos que exista una obligación
              legal de retenerlos.
            </p>
          </section>

          {/* Cambios */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Cambios en el Aviso de Privacidad</h2>
            <p>
              Este aviso de privacidad puede ser actualizado en cualquier momento para reflejar cambios en nuestras
              prácticas, tecnología o por cambios en la ley. Te notificaremos de cambios significativos a través de
              correo electrónico o mediante un aviso prominente en esta página.
            </p>
            <p>
              <strong>Última actualización:</strong> Octubre 2025
            </p>
          </section>

          {/* Contacto */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              10. Contacto para Preguntas sobre Privacidad
            </h2>
            <p>
              Si tienes preguntas o inquietudes sobre este aviso de privacidad o sobre cómo tratamos tus datos
              personales, no dudes en contactarme:
            </p>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <p className="mb-2">
                <strong>Email:</strong>{" "}
                <a href="Castanona226@gmail.com" className="text-primary hover:underline">
                  Castanona226@gmail.com
                </a>
              </p>
              <p>
                <strong>Tiempo de respuesta esperado:</strong> 5-7 días hábiles
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 DevConsulta. Aviso de Privacidad Integral.</p>
          <p className="mt-2">
            <Link href="/" className="text-primary hover:underline">
              Volver a la página principal
            </Link>
          </p>
        </div>
      </main>
    </>
  )
}
