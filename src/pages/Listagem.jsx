import styles from './Listagem.module.css'

function Listagem() {
  return (
    <>
      <main>
        {/* Corrigido de 'class' para 'className' */}
        <div className={styles.div2}>
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preço Estimado</th>
                <th>Editar</th>
                <th>Excluir</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mouse MX Master 3S</td>
                <td>Produtividade</td>
                <td>R$ 650,00</td>
                <td>📝</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>Teclado Mecânico G915 TKL</td>
                <td>Gamer</td>
                <td>R$ 1.100,00</td>
                <td>📝</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>Headset Astro A50 Wireless</td>
                <td>Áudio Gamer</td>
                <td>R$ 1.800,00</td>
                <td>📝</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>Webcam MX Brio</td>
                <td>Vídeo / Streaming</td>
                <td>R$ 950,00</td>
                <td>📝</td>
                <td>🗑️</td>
              </tr>
              <tr>
                <td>Volante G29 Driving Force</td>
                <td>Simuladores</td>
                <td>R$ 1.600,00</td>
                <td>📝</td>
                <td>🗑️</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}

export default Listagem