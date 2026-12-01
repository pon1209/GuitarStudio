(function(root){'use strict';
// UI strings only. Chord symbols, filenames, analysis and stored data remain unchanged.
const entries=`
Acordes y tiempos de un vistazo|Chords and beats at a glance|コードと拍をひと目で
Diagramas y línea de tiempo|Diagrams and timeline|ダイアグラムとタイムライン
Acorde actual y siguiente|Current and next chord|現在と次のコード
Mapa completo de la canción|Full song map|曲全体のマップ
Menú lateral|Sidebar|サイドバー

Alinear al pulso|Align to beat|拍に整列
Editar acorde|Edit chord|コードを編集
Eliminar acorde|Remove chord|コードを削除
Se conserva el intervalo original.|The original time range is preserved.|元の時間範囲を維持します。
Agregar acordes|Add chords|コードを追加
Escribe los acordes|Enter chords|コードを入力
Duración por acorde|Duration per chord|コードの長さ
Un compás|One measure|1小節
Agregar al final|Append to end|末尾に追加
Separa acordes con espacios. Usa una barra para separar compases; los acordes de cada compás se reparten por igual.|Separate chords with spaces; use barlines to divide measures.|スペースでコードを区切り、小節線で小節を区切ります。

Líneas|Lines|ライン
Pulsos por línea|Beats per line|1行あたりの拍数
Auto|Auto|自動
Nueva nota al final|New note at end|末尾に新しい音符
← → Seleccionar nota anterior o siguiente. Al final, añade una nota nueva.|← → Select previous or next note. At the end, add a new note.|← → 前後の音符を選択。末尾で新しい音符を追加。
8 tiempos por línea|8 beats per line|1行8拍
Pulso estimado|Estimated beat grid|推定拍グリッド
Secuencia de acordes por líneas|Chord sequence by lines|行ごとのコード進行
Herramientas de tablatura|Tab tools|タブ譜ツール
Duraciones|Durations|音価
Técnicas de guitarra|Guitar techniques|ギターテクニック
Composición acústica|Acoustic composition|アコースティック作曲
Notas y acordes|Notes and chords|音符とコード
Mezclador|Mixer|ミキサー
Restablecer niveles|Reset levels|音量をリセット
Componer|Compose|作曲
Practicar|Practice|練習
Estudio del mástil|Fretboard study|指板学習
Mostrar diapasón|Show fretboard|指板を表示
Añadir compás|Add bar|小節を追加
Vista previa|Preview|プレビュー
Imprimir / Exportar|Print / Export|印刷・書き出し
Rasgueo abajo|Downstroke|ダウンストローク
Rasgueo arriba|Upstroke|アップストローク
Armónico|Harmonic|ハーモニクス
Ligadura|Tie|タイ
Selecciona dos notas compatibles en la misma cuerda.|Select two compatible notes on the same string.|同じ弦の適切な2音を選択してください。

Pausa la canción para escuchar el patrón.|Pause the song to hear the pattern.|曲を一時停止してパターンを試聴してください。

Quiz de notas|Note quiz|音名クイズ
¡Correcto!|Correct!|正解！
Intenta otra posición|Try another position|別のポジションを選んでください
Encuentra la nota|Find the note|音を探してください
Escuchar patrón|Hear pattern|パターンを試聴
Nota de referencia|Reference note|基準音

Cambios de acorde|Chord changes|コードの変更
Cambios de acorde · pulsa para saltar|Chord changes · click to seek|コード変更・クリックして移動
Estudiar mástil|Study fretboard|指板学習
Mostrar|Display|表示
Notas y octavas|Notes and octaves|音名とオクターブ
Intervalos|Intervals|音程
Ocultar notas|Hide notes|音名を隠す
Raíz|Root|ルート
Escala|Scale|スケール
Cromática|Chromatic|クロマチック
Solo raíz|Root only|ルートのみ
Menor natural|Natural minor|ナチュラルマイナー
Pentatónica menor|Minor pentatonic|マイナーペンタトニック
Tríada mayor|Major triad|メジャートライアド
Nota muerta (X)|Dead note (X)|ミュート音 (X)
Preparando sonido acústico|Loading acoustic sound|アコースティック音色を準備中
Sonido acústico no disponible|Acoustic sound unavailable|アコースティック音色を利用できません
Preparando audio…|Preparing audio…|音声を準備中…
Análisis cancelado.|Analysis cancelled.|解析をキャンセルしました。

Próximos acordes|Upcoming chords|次のコード
Buscar por|Search by|検索方法
Sonido real|Sounding chord|実際に鳴るコード
Forma relativa|Relative shape|カポ基準のフォーム
Trastes relativos al capo.|Frets relative to the capo.|カポから数えたフレットです。
Editar acorde del PDF|Edit PDF chord|PDFのコードを編集
Excluir del PDF|Exclude from PDF|PDFから除外
Excluido|Excluded|除外済み
Revisa el acorde.|Check the chord.|コード名を確認してください。
Ayuda de Guitar Studio|Guitar Studio Help|Guitar Studio ヘルプ
Ayuda|Help|ヘルプ
Manual de usuario|User guide|ユーザーガイド
Descargar manual PDF|Save PDF manual|PDFマニュアルを保存
Manual guardado|Manual saved|マニュアルを保存しました

Editar acorde y posición|Edit chord and fingering|コードと押さえ方を編集
Posiciones alternativas|Alternative fingerings|別の押さえ方
Selecciona una digitación para este momento de la canción.|Choose a fingering for this point in the song.|曲のこの箇所で使う押さえ方を選択します。
Posición automática|Automatic fingering|自動の押さえ方
No hay digitaciones para este acorde.|No fingerings available for this chord.|このコードの押さえ方はありません。

Calidad|Quality|品質
Equilibrada|Balanced|バランス
Detallada|Detailed|高精度
Batería|Drums|ドラム
Bajo|Bass|ベース
Otros instrumentos|Other instruments|その他の楽器
Voz|Vocals|ボーカル
Silenciar|Mute|ミュート
Descargar WAV|Download WAV|WAVを保存
Separación terminada.|Separation complete.|分離が完了しました。
Límite de separación: 6 minutos.|Separation limit: 6 minutes.|分離できる長さは最大6分です。
Reproductor ocupado|Player busy|プレーヤーは処理中です
Preferencias|Preferences|環境設定
Idioma|Language|言語
Apariencia|Appearance|外観
Cambiar tema|Switch theme|テーマを切り替え
Modo claro|Light mode|ライトモード
Modo oscuro|Dark mode|ダークモード
Tu espacio para practicar guitarra|Your guitar practice space|ギター練習スペース
Abrir canción|Open song|曲を開く
Sesión|Session|セッション
Canciones|Songs|曲ライブラリ
Acordes|Chords|コード
Práctica|Practice|練習
PRÁCTICA|PRACTICE|練習
Afinador|Tuner|チューナー
Quitar voz|Remove vocals|ボーカル除去
Editar acordes|Edit chords|コード編集
Exportar PDF|Export PDF|PDF出力
Herramientas|Tools|ツール
Prepara tu práctica|Get ready to practice|練習の準備
Afinar|Tune|チューニング
Metrónomo|Metronome|メトロノーム
Iniciar|Start|開始
Detener|Stop|停止
Compás|Meter|拍子
Tempo original:|Original tempo:|元のテンポ：
Usar BPM original|Use original BPM|元のBPMを使用
Sonido|Sound|音色
Clásico|Classic|クラシック
Madera|Wood|ウッド
Suave|Soft|ソフト
Digital|Digital|デジタル
Reproductor|Player|プレーヤー
Velocidad|Speed|速度
Sin canción|No song|曲なし
Sin capo|No capo|カポなし
Simplificar|Simplify|簡略化
Tono —|Key —|キー —
Tono|Key|キー
Análisis profundo|Deep analysis|詳細解析
PREPARACIÓN|PREPARATION|準備
Análisis completo de acordes y BPM · hasta 6 minutos.|Full chord and BPM analysis · up to 6 minutes.|コードとBPMの詳細解析（最大6分）
Cancelar análisis|Cancel analysis|解析をキャンセル
ACORDE ACTUAL|CURRENT CHORD|現在のコード
PULSO|BEAT|拍
Mostrar próximos acordes|Show upcoming chords|次のコードを表示
Tocando ahora|Playing now|現在
Siguiente|Next|次へ
Abre una canción para comenzar.|Open a song to begin.|曲を開いて開始してください。
Simple|Simple|シンプル
Detallado|Detailed|詳細
Escuchar acorde|Listen to chord|コードを確認
Vista de acordes|Chord view|コード表示
Sección actual|Current section|現在のセクション
Biblioteca|Library|ライブラリ
Biblioteca de acordes|Chord library|コードライブラリ
Acordes de la canción|Song chords|曲のコード
Abre una canción para ver la sección actual y los acordes usados.|Open a song to view its section and chords.|曲を開くとセクションとコードを表示します。
Abre una canción para ver la sección actual y sus acordes.|Open a song to view its section and chords.|曲を開くとセクションとコードを表示します。
Posiciones|Voicings|押さえ方
Posiciones del acorde|Chord voicings|コードの押さえ方
Practica a tu ritmo|Practice at your pace|自分のペースで練習
Volver a sesión|Back to session|セッションに戻る
AHORA|NOW|現在
SIGUIENTE|NEXT|次のコード
Rasgueo|Strumming|ストローク
Analizar rasgueos|Analyze strumming|ストローク解析
Pulsa cada tiempo para alternar silencio, abajo, arriba, apagado y acentos.|Click each step to cycle rest, down, up, mute and accents.|各拍をクリックして休符、ダウン、アップ、ミュート、アクセントを切り替えます。
Compás anterior|Previous bar|前の小節
Siguiente compás|Next bar|次の小節
Restablecer compás|Reset bar|小節をリセット
Aplicar patrón a todos|Apply pattern to all|全小節に適用
Abre una canción|Open a song|曲を開いてください
Usa el reproductor inferior para velocidad y repetición A–B.|Use the player below for speed and A–B looping.|下部のプレーヤーで速度とA–Bリピートを設定できます。
Analizando ataques…|Analyzing onsets…|アタックを解析中…
Patrón sugerido a partir de ataques. Corrige la dirección y los apagados a oído.|Suggested onset-based pattern. Correct direction and mutes by ear.|アタックから推定したパターンです。方向とミュートは耳で確認してください。
¿Aplicar el patrón de este compás a toda la canción?|Apply this bar’s pattern to the entire song?|この小節のパターンを曲全体に適用しますか？
¿Reemplazar los rasgueos guardados por nuevas sugerencias?|Replace saved strumming with new suggestions?|保存したストロークを新しい候補で置き換えますか？
Editar rasgueo|Edit strum|ストローク編集
Abajo|Downstroke|ダウン
Arriba|Upstroke|アップ
Apagado|Mute|ミュート
Silencio|Rest|休符
Acento|Accent|アクセント
Patrón editable|Editable pattern|編集可能なパターン
Patrón sugerido|Suggested pattern|推定パターン
Sin patrón guardado|No saved pattern|保存済みパターンなし
Tiempos del compás|Beats in bar|小節の拍
Buscar|Search|検索
Buscar acorde|Search chord|コードを検索
Buscar acorde: Cm7, D/F#, Gadd9|Search chords: Cm7, D/F#, Gadd9|コードを検索：Cm7, D/F#, Gadd9
Dibujar forma|Draw voicing|押さえ方を入力
Dibujar acorde|Draw chord|コードを入力
Identificar acorde|Identify chord|コードを判定
Selecciona los seis trastes (E A D G B e). X = cuerda silenciada.|Select six frets (E A D G B e). X = muted string.|6本の弦のフレットを選択（E A D G B e）。Xはミュートです。
Círculo de quintas|Circle of fifths|五度圏
Índice|Index|人差し指
Medio|Middle|中指
Anular|Ring|薬指
Meñique|Pinky|小指
Mayor|Major|メジャー
Menor|Minor|マイナー
Dominante 7|Dominant 7|ドミナント7
Menor 7|Minor 7|マイナー7
Mayor 7|Major 7|メジャー7
Mayor 6|Major 6|メジャー6
Menor 6|Minor 6|マイナー6
Dominante 9|Dominant 9|ドミナント9
Menor 9|Minor 9|マイナー9
Mayor 9|Major 9|メジャー9
Disminuido|Diminished|ディミニッシュ
Disminuido 7|Diminished 7|ディミニッシュ7
Aumentado|Augmented|オーギュメント
Semidisminuido|Half-diminished|ハーフディミニッシュ
Power chord|Power chord|パワーコード
Guardados|Saved|保存済み
Alternativas de capo|Capo alternatives|カポの候補
Formas guardadas|Saved voicings|保存済みの押さえ方
Forma|Voicing|押さえ方
Formas|Voicings|押さえ方
Digitación|Voicing|押さえ方
Digitación de guitarra|Guitar fingering|ギターの運指
Notas por cuerda|Notes by string|弦ごとの音
Nombre|Name|名前
Trastes|Frets|フレット
Cejilla|Barre|セーハ
Con cejilla|With barre|セーハあり
Sin cejilla|No barre|セーハなし
Sí|Yes|はい
No|No|いいえ
Silenciada|Muted|ミュート
Escuchar|Listen|試聴
▶ Escuchar|▶ Listen|▶ 試聴
☆ Guardar|☆ Save|☆ 保存
★ Guardado|★ Saved|★ 保存済み
Usar posición|Use voicing|この押さえ方を使用
Afinación estándar · trastes relativos a la cejuela (sin capo).|Standard tuning · frets relative to the nut (no capo).|標準チューニング・ナット基準のフレット（カポなし）。
Todavía no tienes formas guardadas.|No saved voicings yet.|保存済みの押さえ方はありません。
No hay digitaciones completas cómodas para este acorde.|No comfortable complete voicings for this chord.|このコードに適した押さえ方がありません。
Acorde no válido. Ejemplos: Cm7, D/F#, Gadd9.|Invalid chord. Examples: Cm7, D/F#, Gadd9.|無効なコードです。例：Cm7, D/F#, Gadd9。
No hay coincidencia exacta o la digitación excede cuatro trastes/cuatro dedos.|No exact match, or the fingering spans more than four frets/fingers.|完全一致がないか、4フレット／4本指の範囲を超えています。
Todos los trastes|All frets|全フレット
Acorde|Chord|コード
Interpretar como|Interpret as|解釈
Forma con capo|Capo shape|カポ使用時の形
Sonido real|Sounding pitch|実音
Arpegios|Arpeggios|アルペジオ
Inversiones|Inversions|転回形
Tríadas|Triads|トライアド
Favoritos|Favorites|お気に入り
Inverso|Inversion|転回形
Mostrar menos|Show less|表示を減らす
No hay posiciones con estos filtros.|No voicings match these filters.|条件に合う押さえ方がありません。
Alternativas de capo en orden (0–12)|Capo alternatives in order (0–12)|カポの候補（0〜12順）
Afinador de guitarra|Guitar tuner|ギターチューナー
Afinación estándar · A = 440 Hz|Standard tuning · A = 440 Hz|標準チューニング・A = 440 Hz
Afinación estándar E A D G B E. Toca una sola cuerda al aire y ajusta hasta que la aguja esté en el centro.|Standard tuning E A D G B E. Play one open string and tune until the needle is centered.|標準チューニング E A D G B E。開放弦を1本鳴らし、針が中央になるよう調整してください。
Selecciona una cuerda o usa Auto. Toca una sola cuerda al aire.|Choose a string or Auto. Play one open string.|弦または自動を選択し、開放弦を1本鳴らしてください。
Toca una cuerda al aire|Play an open string|開放弦を鳴らしてください
Grave · tensa|Flat · tighten|低い・締める
Correcta|In tune|適正
Aguda · afloja|Sharp · loosen|高い・緩める
Esperando sonido…|Waiting for sound…|音を待っています…
Permite el acceso al micrófono|Allow microphone access|マイクのアクセスを許可してください
¡Afinada!|In tune!|チューニング完了！
Comprueba la cuerda y la octava|Check string and octave|弦とオクターブを確認
Tensa un poco la cuerda|Tighten the string slightly|弦を少し締めてください
Afloja un poco la cuerda|Loosen the string slightly|弦を少し緩めてください
Entrada de audio|Audio input|音声入力
Elegir cuerda|Choose string|弦を選択
Detectar|Detect|検出
Auto|Auto|自動
Editar|Edit|編集
Editar acorde|Edit chord|コードを編集
Selecciona un acorde de la lista para corregirlo.|Select a chord from the list to correct it.|一覧から修正するコードを選択してください。
Selecciona un acorde por su tiempo, corrige su nombre y guarda. Las modificaciones se conservan en tu proyecto.|Select a chord by time, correct its name and save. Changes are kept in your project.|時間でコードを選び、名前を修正して保存します。変更はプロジェクトに保存されます。
Nuevo acorde (posición con capo actual)|New chord (shape with current capo)|新しいコード（現在のカポ位置）
Admite mayores, menores, 7, maj7, m7, dim, aug, sus2, sus4 y N.C.|Supports major, minor, 7, maj7, m7, dim, aug, sus2, sus4 and N.C.|メジャー、マイナー、7、maj7、m7、dim、aug、sus2、sus4、N.C. に対応。
Restaurar detectado|Restore detected chord|検出結果に戻す
Guardar acorde|Save chord|コードを保存
Restaurar todos|Restore all|すべて復元
Terminar edición|Finish editing|編集を終了
Restaurar|Restore|復元
Quitar|Remove|削除
Listo|Done|完了
Preparar PDF|Prepare PDF|PDFの準備
PDF · Acordes en orden|PDF · Chords in order|PDF・コード進行
PDF · Biblioteca de acordes|PDF · Chord library|PDF・コードライブラリ
Acordes en orden|Chords in order|コード進行
Tiempo / número|Time / number|時間／番号
Acción|Action|操作
Sección|Section|セクション
Corrige o quita los acordes. Las secciones musicales son orientativas: puedes cambiar su nombre o marcar dónde empiezan. Los cambios se aplican solo al PDF.|Correct or remove chords. Section labels are estimates; rename them or mark their starts. Changes apply only to the PDF.|コードの修正・削除ができます。セクション名は推定です。名前と開始位置を変更できます。変更はPDFのみに適用されます。
Incluir diagramas de guitarra|Include guitar diagrams|コード図を含める
Restaurar lista|Reset list|一覧を復元
Descargar PDF|Download PDF|PDFを保存
Cancelar|Cancel|キャンセル
Cerrar|Close|閉じる
Canciones guardadas|Saved songs|保存済みの曲
Buscar canción|Search song|曲を検索
Exportar canción|Export song|曲をエクスポート
Exportar biblioteca|Export library|ライブラリをエクスポート
Importar .gstudio|Import .gstudio|.gstudioをインポート
Limpiar caché|Clear cache|キャッシュを削除
Reanalizar canción|Reanalyze song|曲を再解析
Los proyectos nuevos no duplican el audio. Al abrirlos, selecciona el archivo original si es necesario.|New projects do not duplicate audio. Select the original file if needed when opening.|新規プロジェクトは音声を複製しません。必要に応じて元のファイルを選択してください。
No hay canciones guardadas que coincidan.|No matching saved songs.|一致する保存済みの曲がありません。
Caché temporal eliminada. Biblioteca conservada.|Temporary cache cleared. Library kept.|一時キャッシュを削除しました。ライブラリは保持されています。
Abre primero una canción.|Open a song first.|先に曲を開いてください。
Abre primero una canción analizada.|Open an analyzed song first.|先に解析済みの曲を開いてください。
¿Eliminar únicamente las pistas instrumentales regenerables? Los proyectos y sus ajustes se conservan.|Delete only regenerable instrumental tracks? Projects and settings are kept.|再生成できる伴奏音源のみ削除しますか？プロジェクトと設定は保持されます。
Proyecto recuperado sin analizar.|Project restored without reanalysis.|再解析せずにプロジェクトを復元しました。
Análisis listo.|Analysis ready.|解析完了。
Verificación acústica incluida.|Acoustic verification included.|音響検証済み。
Verificación acústica no disponible; se usaron las salidas neuronales.|Acoustic verification unavailable; neural outputs used.|音響検証が利用できないため、ニューラル解析結果を使用しました。
Ajusta el tempo manualmente.|Adjust tempo manually.|テンポを手動で調整してください。
Pulsa reproducir para practicar.|Press play to practice.|再生を押して練習を開始。
Análisis cancelado. Puedes volver a abrir la canción.|Analysis canceled. You can reopen the song.|解析をキャンセルしました。曲を開き直せます。
No se pudo completar el análisis. El audio sigue disponible.|Analysis failed. Audio is still available.|解析に失敗しました。音声は再生できます。
Pausar|Pause|一時停止
Reproducir|Play|再生
Repetir A–B|Loop A–B|A–Bリピート
Borrar|Clear|消去
Repetición activada|Loop enabled|リピート有効
Fragmento marcado|Range marked|範囲を設定済み
Marca inicio y fin durante la reproducción.|Mark start and end during playback.|再生中に開始と終了を設定してください。
Tempo de la canción|Song tempo|曲のテンポ
Tempo corregido|Corrected tempo|修正テンポ
Original|Original|オリジナル
Aplicar|Apply|適用
Recomendar capo|Recommend capo|カポを提案
Evaluando posiciones…|Evaluating voicings…|押さえ方を評価中…
No se pudo calcular|Could not calculate|計算できませんでした
Selecciona el traste del capo.|Select the capo fret.|カポのフレットを選択してください。
Smart Pulse|Smart Pulse|スマートパルス
Ajusta el compás y primer tiempo.|Adjust meter and downbeat.|拍子と最初の拍を調整してください。
Primer tiempo (índice)|Downbeat (index)|最初の拍（インデックス）
Detectar compás|Detect meter|拍子を検出
Compás incierto.|Uncertain meter.|拍子が不確かです。
Pulsos insuficientes.|Insufficient beats.|拍の情報が不足しています。
Analizar ritmo|Analyze rhythm|リズム解析
Toca el acorde indicado|Play the indicated chord|表示されたコードを弾いてください
Nivel del micrófono|Microphone level|マイク入力レベル
Pulsa Escuchar para comenzar.|Press Listen to begin.|確認を押して開始してください。
Selecciona primero un acorde de la canción.|Select a song chord first.|先に曲のコードを選択してください。
Sin voz|Instrumental|ボーカルなし
Descargar instrumental (WAV)|Download instrumental (WAV)|伴奏を保存（WAV）
Separación local. La primera vez requiere descargar unos 79 MB.|Local separation. First use requires a download of about 79 MB.|ローカル音源分離。初回は約79 MBのダウンロードが必要です。
Conserva la posición, velocidad y volumen. Los acordes y el BPM siguen siendo los del análisis original.|Keeps position, speed and volume. Chords and BPM remain from the original analysis.|再生位置・速度・音量を保持します。コードとBPMは元の解析結果を使用します。
Pulsa Quitar voz para crear la pista instrumental.|Press Remove vocals to create the instrumental track.|ボーカル除去を押して伴奏を作成します。
Pista instrumental recuperada.|Instrumental track restored.|伴奏を復元しました。
Pista instrumental lista. Elige «Sin voz» para escucharla.|Instrumental ready. Choose Instrumental to listen.|伴奏が完成しました。「ボーカルなし」を選択してください。
Preparando audio…|Preparing audio…|音声を準備中…
Preparando el modelo local (primera vez necesita Internet)…|Preparing local model (Internet required on first use)…|ローカルモデルを準備中（初回はネット接続が必要）…
Abriendo audio…|Opening audio…|音声を開いています…
Proceso cancelado.|Process canceled.|処理をキャンセルしました。
Audio original restaurado.|Original audio restored.|元の音声に戻しました。
Más herramientas|More tools|その他のツール
Sin acordes detectados en el fragmento.|No chords detected in this range.|この範囲にコードが検出されませんでした。
Selecciona un fragmento.|Select a range.|範囲を選択してください。
Inicio (segundos)|Start (seconds)|開始（秒）
Fin (segundos)|End (seconds)|終了（秒）
Velocidad inicial (%)|Starting speed (%)|開始速度（%）
Objetivo (%)|Target (%)|目標（%）
Aumento (%)|Increment (%)|増加幅（%）
Repeticiones por nivel|Repeats per level|各レベルの繰り返し回数
Comenzar|Begin|開始
Inicio actual|Current start|現在の開始
Fin actual|Current end|現在の終了
Práctica detenida.|Practice stopped.|練習を停止しました。
Sesión de práctica|Practice session|練習セッション
Tu próxima canción|Your next song|次の曲
Intro|Intro|イントロ
Estrofa|Verse|ヴァース
Precoro|Pre-chorus|プリコーラス
Coro|Chorus|サビ
Puente|Bridge|ブリッジ
Outro|Outro|アウトロ
Canción|Song|曲
Instrumental|Instrumental|伴奏
Solo|Solo|ソロ
Interludio|Interlude|間奏
Accesos rápidos|Shortcuts|ショートカット
Cambiar capo|Change capo|カポを変更
Ir al metrónomo|Go to metronome|メトロノームへ
Ver más acordes|Show more chords|より多くのコードを表示
Ver menos acordes|Show fewer chords|表示コード数を減らす
Alejar|Zoom out|縮小
Acercar|Zoom in|拡大
Tonalidad estimada|Estimated key|推定キー
Línea de tiempo de acordes y pulsos|Chord and beat timeline|コードと拍のタイムライン
Posición de reproducción|Playback position|再生位置
Volumen canción|Song volume|曲の音量
Reducir BPM|Decrease BPM|BPMを下げる
Aumentar BPM|Increase BPM|BPMを上げる
BPM del metrónomo|Metronome BPM|メトロノームのBPM
Forma de onda de la canción|Song waveform|曲の波形
Cerrar editor|Close editor|エディターを閉じる
Seleccionar acorde|Select chord|コードを選択
Ej. Dsus4, Cmaj7, Am7|E.g. Dsus4, Cmaj7, Am7|例：Dsus4, Cmaj7, Am7
Local|Local|ローカル
Acordes en orden. Pulsa uno para ir a ese momento. Los nombres de sección son estimados.|Chords in order. Click one to jump to that moment. Section names are estimates.|コードを順番に表示します。クリックしてその位置に移動できます。セクション名は推定です。
Sin título nuevo|No new section title|新しい見出しなし
Canción completa|Entire song|曲全体
Eliminar|Delete|削除
No se pudo abrir el micrófono|Could not open microphone|マイクを開けませんでした
Selecciona un acorde|Select a chord|コードを選択してください
Acorde no compatible|Unsupported chord|非対応のコード
Micrófono…|Microphone…|マイク…
Escucha cancelada|Listening canceled|確認をキャンセルしました
Error de grabación|Recording error|録音エラー
Analizando notas…|Analyzing notes…|音を解析中…
Sin notas claras|No clear notes|明確な音がありません
Analizar compás automáticamente|Analyze meter automatically|拍子を自動解析
Comprobar acorde con micrófono|Check chord with microphone|マイクでコードを確認
Toca 5 segundos de guitarra.|Play guitar for 5 seconds.|ギターを5秒間弾いてください。
Tiempo agotado|Timed out|タイムアウト
Error de análisis|Analysis error|解析エラー
La canción o tempo cambió|Song or tempo changed|曲またはテンポが変更されました
La canción cambió|Song changed|曲が変更されました
Línea de acordes|Chord timeline|コードタイムライン
Todavía no hay acordes detectados.|No chords detected yet.|まだコードが検出されていません。
Todavía no hay acordes registrados.|No chords recorded yet.|まだコードが登録されていません。
Se llena con el reconocimiento.|Populated after analysis.|解析後に表示されます。
Sección actual para practicar y biblioteca de acordes detectados.|Current practice section and detected chord library.|現在の練習セクションと検出コードのライブラリ。
Activado: interpretación anterior simplificada. Desactivado: conserva cambios breves y acordes complejos.|On: previous simplified interpretation. Off: preserves brief changes and complex chords.|オン：従来の簡略化。オフ：短い変化や複雑なコードを保持します。
Acorde no válido. Ejemplos: C, Am, G7, F#maj7.|Invalid chord. Examples: C, Am, G7, F#maj7.|無効なコードです。例：C、Am、G7、F#maj7。
Archivo de Guitar Studio incompatible.|Incompatible Guitar Studio file.|互換性のないGuitar Studioファイルです。
Proyecto inválido o duplicado.|Invalid or duplicate project.|無効または重複したプロジェクトです。
Archivo demasiado grande (máximo 64 MB).|File too large (maximum 64 MB).|ファイルが大きすぎます（最大64 MB）。
No hay proyectos ni formas guardados.|No saved projects or voicings.|保存されたプロジェクトや押さえ方がありません。
Hay datos guardados incompatibles. Usa Reanalizar canción si deseas reemplazarlos.|Saved data is incompatible. Use Reanalyze song to replace it.|保存データに互換性がありません。置き換える場合は曲を再解析してください。
Abre una canción primero.|Open a song first.|先に曲を開いてください。
Espera a que termine el análisis de acordes.|Wait for chord analysis to finish.|コード解析の完了を待ってください。
Espera a que termine el análisis.|Wait for analysis to finish.|解析の完了を待ってください。
Límite de separación: 15 minutos.|Separation limit: 15 minutes.|音源分離の上限は15分です。
El archivo supera 150 MB.|File exceeds 150 MB.|ファイルが150 MBを超えています。
Pista instrumental · pulsa reproducir para practicar.|Instrumental track · press play to practice.|伴奏音源・再生を押して練習を開始。
No se pudo abrir el audio|Could not open audio|音声を開けませんでした
Audio HQ no disponible; reproducción normal|HQ audio unavailable; normal playback|高品質音声を利用できないため通常再生
Audio HQ: modo normal|HQ audio: normal mode|高品質音声：通常モード
Ej. Am, G7, F#maj7|E.g. Am, G7, F#maj7|例：Am、G7、F#maj7
Procesando audio|Processing audio|音声処理中
Escribe seis trastes relativos al capo, de grave a agudo. Usa x para silenciar. Ej. 3 2 0 0 0 3|Enter six frets relative to capo, low to high. Use x for muted strings. E.g. 3 2 0 0 0 3|カポを基準に低音弦から6つのフレットを入力します。ミュートはx。例：3 2 0 0 0 3
Concentración|Focus|集中モード
Contraer menú lateral|Collapse sidebar|サイドバーを折りたたむ
Contraer herramientas|Collapse tools|ツールを折りたたむ
Sistema|System|システム
Claro|Light|ライト
Oscuro|Dark|ダーク
Práctica inteligente|Smart practice|スマート練習
Cuenta regresiva|Count-in|カウントイン
Velocidad progresiva|Progressive speed|段階的な速度調整
Incremento|Increment|増加幅
Repeticiones por incremento|Repeats per increment|増加ごとの繰り返し回数
Almacenamiento|Storage|ストレージ
Guardar automáticamente|Autosave|自動保存
Límite de caché|Cache limit|キャッシュ上限
Respaldo automático diario|Daily automatic backup|毎日の自動バックアップ
Guardar sesión|Save session|セッションを保存
Crear respaldo local|Create local backup|ローカルバックアップを作成
Exportar último respaldo|Export latest backup|最新のバックアップをエクスポート
Sesión guardada|Session saved|セッションを保存しました
Respaldo local guardado|Local backup saved|ローカルバックアップを保存しました
Respaldo exportado|Backup exported|バックアップをエクスポートしました
No hay respaldo disponible|No backup available|バックアップがありません
No hay proyectos guardados.|No saved projects.|保存されたプロジェクトはありません。
Desarrollador|Developer|開発者
Procesamiento local|Local processing|ローカル処理
Deshacer|Undo|元に戻す
Rehacer|Redo|やり直す
Continuar última sesión|Resume last session|最後のセッションを再開
Ajustes de práctica|Practice settings|練習設定

Rasgueos sugeridos|Suggested strumming|おすすめのストローク
Patrones de acompañamiento, no una transcripción exacta.|Accompaniment patterns, not an exact transcription.|伴奏パターンの提案です。正確な採譜ではありません。
Aplicar a|Apply to|適用範囲
Compás actual|Current bar|現在の小節
Sección actual|Current section|現在のセクション
Toda la canción|Entire song|曲全体
Corcheas constantes|Straight eighths|均等な8分音符
Pop acústico|Acoustic pop|アコースティックポップ
Balada suave|Soft ballad|穏やかなバラード
Acentos en contratiempo|Offbeat accents|裏拍アクセント
Rasgueo con apagado|Muted strumming|ミュートストローク
Pulso básico|Basic beat|基本ビート
Vals suave|Soft waltz|穏やかなワルツ
Balanceo en 6/8|6/8 sway|6/8拍子の揺れ
Patrón aplicado|Pattern applied|パターンを適用しました
¿Aplicar el patrón sugerido a varios compases?|Apply the suggested pattern to multiple bars?|提案パターンを複数の小節に適用しますか？
Crea tus propias tablaturas y partituras. Entrada manual, sin análisis neuronal.|Create your own tabs and scores. Manual input, no neural analysis.|タブ譜と楽譜を作成。手入力で、AI解析は行いません。
Composiciones|Compositions|作曲データ
Nuevo|New|新規
Título de la composición|Composition title|曲名
Eliminar proyecto|Delete project|プロジェクトを削除
Duración|Duration|音符の長さ
Redonda|Whole note|全音符
Blanca|Half note|2分音符
Negra|Quarter note|4分音符
Corchea|Eighth note|8分音符
Semicorchea|Sixteenth note|16分音符
Acorde simultáneo|Simultaneous chord|同時に鳴らすコード
Diapasón|Fretboard|指板
Pentagrama|Staff|五線譜
Tablatura|Tablature|タブ譜
Quitar nota o acorde|Remove note or chord|音符・コードを削除
Añadir al final|Append at end|末尾に追加
Técnica|Technique|奏法
Nombre del acorde|Chord name|コード名
Aplicar edición|Apply edit|編集を適用
Partitura y tablatura|Score and tablature|楽譜とタブ譜
Ambas|Both|両方
Reproducir composición|Play composition|作曲データを再生
Exportar proyecto|Export project|プロジェクトを書き出す
Importar proyecto|Import project|プロジェクトを読み込む
Sin título|Untitled|無題
Composición guardada|Composition saved|作曲データを保存しました
Almacenamiento no disponible|Storage unavailable|ストレージを利用できません
Límite de biblioteca alcanzado|Library limit reached|ライブラリの上限に達しました
Nota fuera del alcance de la guitarra|Note outside guitar range|ギターの音域外です
Añadir nota|Add note|音符を追加
Posiciones alternativas|Alternative positions|別のポジション
¿Eliminar esta composición?|Delete this composition?|この作曲データを削除しますか？
El capo deja algunas notas fuera del diapasón|Capo puts some notes outside the fretboard|カポにより指板の範囲外となる音符があります
Proyecto incompatible|Incompatible project|互換性のないプロジェクト
Límite de 1000 eventos|1000-event limit|1000イベントの上限
Pulsa una nota para editarla. Usa Añadir al final para continuar.|Select a note to edit it. Use Append at end to continue.|音符を選んで編集します。続けるには末尾に追加を押します。
Repetir composición|Loop composition|作曲データを繰り返す
¿Crear una composición nueva con los acordes de la canción? El ritmo se redondea a semicorcheas.|Create a new composition from the song chords? Timing is rounded to sixteenth notes.|曲のコードから新しい作曲データを作成しますか？リズムは16分音符に丸められます。
Acordes importados como acompañamiento aproximado.|Chords imported as approximate accompaniment.|コードを伴奏の目安として読み込みました。
Smart Capo|Smart Capo|スマートカポ
Compara posiciones de toda la canción. Las puntuaciones estiman comodidad, no precisión musical.|Compare positions across the song. Scores estimate ease of playing, not musical accuracy.|曲全体の押さえ方を比較します。スコアは弾きやすさの目安です。
Evaluando capo|Evaluating capo|カポを評価中
Dificultad relativa|Relative difficulty|相対難易度
Sin posición|No fingering|押さえ方なし
Posiciones disponibles|Fingerings available|押さえ方あり
Digitación inteligente|Smart fingering|スマート運指
Editor de pulso|Beat editor|拍エディター
Selecciona una marca para ajustar su tiempo. Los acordes no cambian.|Select a beat marker to adjust its time. Chords remain unchanged.|拍マーカーを選択して時刻を調整します。コードは変わりません。
Tiempo (s)|Time (s)|時間 (秒)
Primer tiempo|Downbeat|小節の先頭拍
Marcar primer tiempo|Set downbeat|先頭拍を設定
Regenerar pulso|Regenerate beats|拍を再生成
Editor visual de pulso|Visual beat editor|ビジュアル拍エディター
Editar intervalo|Edit time range|区間を編集
Divide, inserta o une acordes cambiando un intervalo en segundos. La operación admite Deshacer.|Split, insert or merge chords by editing a time range in seconds. Undo is available.|秒単位の区間を編集してコードを分割、挿入、結合します。元に戻せます。
Inicio (s)|Start (s)|開始 (秒)
Final (s)|End (s)|終了 (秒)
Acorde (forma con capo)|Chord (capo shape)|コード (カポ相対)
Detectado originalmente|Originally detected|元の検出結果
Dividir aquí|Split here|ここで分割
Unir con siguiente|Merge with next|次と結合
Escuchar fragmento|Listen to excerpt|区間を試聴
Fragmento|Excerpt|区間
Repeticiones|Repeats|繰り返し回数
Infinitas|Infinite|無制限
Repetir|Repeat|繰り返す
Mi progreso|My progress|練習記録
Práctica completada|Practice complete|練習完了
Tiempo de práctica|Practice time|練習時間
Todavía no hay evaluaciones de micrófono.|No microphone evaluations yet.|マイクによる評価はまだありません。
Copiar compás|Copy measure|小節をコピー
Pegar después|Paste after|後に貼り付け
Duplicar compás|Duplicate measure|小節を複製
Importar MIDI / MusicXML|Import MIDI / MusicXML|MIDI / MusicXML を読み込む
Acompañamiento de acordes|Chord accompaniment|コード伴奏
Importar como proyecto nuevo|Import as new project|新規プロジェクトとして読み込む
Importación cancelada|Import cancelled|読み込みをキャンセルしました
Mostrar / ocultar herramientas|Show / hide tools|ツールを表示・非表示
Compás copiado|Measure copied|小節をコピーしました
Usa un compás completo sin eventos que crucen sus límites.|Use a complete measure with no events crossing its boundaries.|境界をまたぐ音符や休符がない完全な小節を選択してください。
Partitura importada · ritmo redondeado a semicorcheas|Score imported · rhythm rounded to sixteenth notes|楽譜を読み込みました · リズムは16分音符に丸められます
Voces con duraciones independientes: importación no compatible|Independent voice durations: import not supported|独立した声部の音価は読み込めません
Selecciona un MIDI con una sola pista melódica|Choose a MIDI with a single melodic track|メロディートラックが1つのMIDIを選択してください
Usa MusicXML de una sola parte|Use single-part MusicXML|単一パートのMusicXMLを使用してください
Duración por cuerda|Duration per string|弦ごとの音価
Duración del evento|Event duration|イベントの音価
Aplicar duración|Apply duration|音価を適用
Las notas se apagan al volver a tocar la misma cuerda.|Notes stop when the same string is played again.|同じ弦を再び弾くと音が止まります。
Regenera el pulso antes de aplicar un BPM distinto.|Regenerate beats before applying a different BPM.|異なるBPMを適用する前に拍を再生成してください。
Pantalla siempre activa|Keep screen awake|画面を常にオン
Pantalla completa|Fullscreen|フルスクリーン
Función nativa no disponible|Native feature unavailable|ネイティブ機能を利用できません
Pantalla activa mientras Guitar Studio esté abierto|Screen stays awake while Guitar Studio is open|Guitar Studioの起動中は画面をオンに保ちます
Reposo normal restaurado|Normal sleep restored|通常のスリープに戻りました
Buscar canciones o funciones…|Search songs or commands…|曲や機能を検索…
Buscar funciones (⌘ K)|Search commands (⌘ K)|機能を検索 (⌘ K)
Organizar herramientas|Arrange tools|ツールを整理
Restablecer orden|Reset order|順序をリセット
Subir|Move up|上へ
Bajar|Move down|下へ
Guardar sesión|Save session|セッションを保存
Eventos seleccionados|Selected events|選択中のイベント
Shift: rango · ⌘: selección múltiple|Shift: range · ⌘: multiple selection|Shift：範囲 · ⌘：複数選択
▶ Reproducir desde selección|▶ Play from selection|▶ 選択位置から再生
Reproducir desde selección|Play from selection|選択位置から再生
Mover antes|Move earlier|前へ移動
Mover después|Move later|後へ移動
Quitar selección|Clear selection|選択を解除
Historial|History|履歴
Zoom del diapasón|Fretboard zoom|指板の拡大縮小
`;const dict=new Map(entries.trim().split('\n').map(line=>{const [es,en,ja]=line.split('|');return [es,[en,ja]]}));
let lang='es';try{const v=localStorage.getItem('studio-language');if(['es','en','ja'].includes(v))lang=v}catch{};
const dynamic=[[/^Nota (\d+) \/ (\d+)$/,'Note $1 / $2','音符 $1 / $2'],[/^Analizando ataques… (\d+)%$/,'Analyzing attacks… $1%','アタックを解析中… $1%'],[/^Patrón aplicado · (\d+) compases$/,'Pattern applied · $1 bars','$1小節にパターンを適用'],
[/^(\d+) de (\d+) acordes incluidos$/,'$1 of $2 chords included','$2コード中$1コードを含む'],
[/^Acorde en (.+) · (.+) · capo (\d+)$/,'Chord at $1 · $2 · capo $3','$1・$2 のコード・カポ $3'],
[/^Editar acorde (\d+)$/,'Edit chord $1','コード $1 を編集'],[/^Quitar acorde (\d+)$/,'Remove chord $1','コード $1 を削除'],[/^Restaurar acorde (\d+)$/,'Restore chord $1','コード $1 を復元'],[/^Sección que comienza en el acorde (\d+)$/,'Section starting at chord $1','コード $1 から始まるセクション'],
[/^Analizando pulso… (.+)$/,'Analyzing beats… $1','拍を解析中… $1'],[/^Pulso actualizado: (.+) BPM · (\d+) comienzos de compás detectados\.$/,'Beat updated: $1 BPM · $2 downbeats detected.','拍を更新：$1 BPM・$2箇所の小節開始を検出。'],
[/^Toca (.+) con tu capo durante 5 segundos…$/,'Play $1 with your capo for 5 seconds…','カポを付けて $1 を5秒間弾いてください…'],[/^No disponible: (.+)$/,'Unavailable: $1','利用できません：$1'],
[/^Notas: (.+) · Bien: (.+) · Faltantes: (.+) · Otras: (.+)\. Evaluación orientativa\.$/,'Notes: $1 · Correct: $2 · Missing: $3 · Other: $4. Approximate assessment.','音：$1・正解：$2・不足：$3・その他：$4。参考評価です。'],
[/^Detectado: (.+) BPM\. Ajusta el pulso, no la velocidad del audio\.$/,'Detected: $1 BPM. Adjust the beat, not audio speed.','検出：$1 BPM。再生速度ではなく拍を調整します。'],
[/^Recomendado: traste (\d+)$/,'Recommended: fret $1','推奨：$1フレット'],[/^Recomendado: sin capo$/,'Recommended: no capo','推奨：カポなし'],


[/^Compás (\d+) de (\d+)$/, 'Bar $1 of $2','小節 $1 / $2'],[/^Traste (\d+)$/, 'Fret $1','$1フレット'],[/^Capo · traste (\d+)$/, 'Capo · fret $1','カポ・$1フレット'],[/^Tono (.+)$/, 'Key $1','キー $1'],[/^Tocando ahora: (.+)$/, 'Playing now: $1','現在：$1'],[/^Siguiente: (.+)$/, 'Next: $1','次：$1'],[/^(\d+) acordes usados$/, '$1 chords used','$1個の使用コード'],[/^(\d+) acordes · análisis completo$/, '$1 chords · full analysis','$1コード・解析完了'],[/^(\d+) posiciones$/, '$1 voicings','$1種類の押さえ方'],[/^Posición (\d+)$/, 'Voicing $1','押さえ方 $1'],[/^Posición (\d+) · Con cejilla$/, 'Voicing $1 · Barre','押さえ方 $1・セーハあり'],[/^Posición (\d+) · Sin cejilla$/, 'Voicing $1 · No barre','押さえ方 $1・セーハなし'],[/^Relativo menor: (.+)$/, 'Relative minor: $1','平行短調：$1'],[/^Suena (.+)$/, 'Sounds as $1','実音 $1'],[/^Guardado: (.+)$/, 'Saved: $1','保存先：$1'],[/^Coincidencias: (.+)$/, 'Matches: $1','一致：$1'],[/^Cuerda (\d+)$/, 'String $1','$1弦'],[/^Cuerda (\d+) · seleccionada$/, 'String $1 · selected','$1弦・選択中'],[/^Cuerda (\d+) · detectada$/, 'String $1 · detected','$1弦・検出'],[/^Editar tiempo (\d+): (.+)$/, 'Edit beat $1: $2','$1拍を編集：$2'],[/^Editar contratiempo: (.+)$/, 'Edit offbeat: $1','裏拍を編集：$1'],[/^Importados: (\d+)\. Existentes conservados: (\d+)\. Selecciona el audio original para reproducir\.$/, 'Imported: $1. Existing kept: $2. Select original audio to play.','インポート：$1件。既存：$2件を保持。再生には元の音声を選択してください。'],[/^(\d+) BPM estimados\.$/,'$1 BPM estimated.','推定 $1 BPM。'],[/^Ver (\d+) posiciones más$/,'Show $1 more voicings','さらに$1種類を表示'],[/^Detectado: (.+)$/,'Detected: $1','検出：$1'],[/^Error: (.+)$/,'Error: $1','エラー：$1'],[/^No se pudo guardar: (.+)$/,'Could not save: $1','保存できませんでした：$1']];
function translate(s,l=lang){if(l==='es'||typeof s!=='string')return s;const idx=l==='ja'?1:0;const clean=s.trim();if(!clean)return s;const noteNames={Mi:'E',La:'A',Re:'D',Sol:'G',Si:'B'};const stringNote=clean.match(/^(\d+) · (Mi|La|Re|Sol|Si)$/);if(stringNote)return l==='ja'?stringNote[1]+'弦・'+noteNames[stringNote[2]]:stringNote[1]+' · '+noteNames[stringNote[2]];let v=dict.get(clean)?.[idx];if(!v)for(const [r,en,ja] of dynamic){if(r.test(clean)){v=clean.replace(r,idx?ja:en);break;}}if(!v&&clean.includes(' · ')){const parts=clean.split(' · ');const result=parts.map(p=>dict.get(p)?.[idx]||p).join(' · ');if(result!==clean)v=result;}
if(!v&&/^(Análisis listo\.|Proyecto recuperado sin analizar\.)/.test(clean)){v=clean;for(const k of ['Análisis listo.','Proyecto recuperado sin analizar.','Verificación acústica incluida.','Verificación acústica no disponible; se usaron las salidas neuronales.','Ajusta el tempo manualmente.','Pulsa reproducir para practicar.'])v=v.replace(k,dict.get(k)[idx]);v=v.replace(/(\d+) BPM estimados\./g,idx?'推定 $1 BPM。':'$1 BPM estimated.');}
if(!v&&/ · dedo \d+$/.test(clean))v=clean.replace(/ · dedo (\d+)$/,idx?'・指 $1':' · finger $1');return v?s.replace(clean,()=>v):s;}
const rawText=new WeakMap(),rawAttr=new WeakMap();const attrs=['title','aria-label','placeholder','alt'];let observer;
function textNode(n){const p=n.parentElement;if(!p||p.closest('script,style,textarea,[data-no-i18n]'))return;const prev=rawText.get(n),value=n.nodeValue;const raw=prev&&value===prev.last?prev.raw:value;const next=translate(raw);rawText.set(n,{raw,last:next});if(next!==value){if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=raw;n.nodeValue=next;}}
function attrNode(el){if(el.closest('[data-no-i18n]'))return;let map=rawAttr.get(el);if(!map){map={};rawAttr.set(el,map)}for(const k of attrs){if(!el.hasAttribute(k))continue;const value=el.getAttribute(k),prev=map[k],raw=prev&&value===prev.last?prev.raw:value,next=translate(raw);map[k]={raw,last:next};if(next!==value)el.setAttribute(k,next);}}
function walk(n){if(n.nodeType===3){textNode(n);return}if(n.nodeType!==1)return;attrNode(n);const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(w.nextNode()){const x=w.currentNode;if(x.nodeType===3)textNode(x);else attrNode(x);}}
function raw(el){return [...el.childNodes].map(n=>n.nodeType===3?(rawText.get(n)?.last===n.nodeValue?rawText.get(n).raw:n.nodeValue):n.textContent).join('');}
function setLanguage(l){if(!['es','en','ja'].includes(l))return;lang=l;document.documentElement.lang=l;const select=document.getElementById('prefs123Language');if(select)select.value=l;try{localStorage.setItem('studio-language',l)}catch{};if(document.body)walk(document.body);document.dispatchEvent(new CustomEvent('studio-language',{detail:l}));}
root.StudioI18n={t:translate,raw,setLanguage,get language(){return lang},dictionary:dict};
if(typeof module==='object'&&module.exports){module.exports={translate,dict};return;}
function init(){const head=document.querySelector('.header-tools'),theme=document.getElementById('themeToggle');if(!head||!theme)return;const wrapper=document.createElement('div');wrapper.className='prefs123';wrapper.innerHTML=`<button id="prefs123Toggle" type="button" aria-label="Preferencias" title="Preferencias" aria-expanded="false"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9.5 3h5l.5 2.4 2 .9 2.1-1.2 2.4 4.2-1.7 1.7v2l1.7 1.7-2.4 4.2-2.1-1.2-2 .9-.5 2.4h-5L9 18.6l-2-.9-2.1 1.2-2.4-4.2 1.7-1.7v-2L2.5 9.3l2.4-4.2L7 6.3l2-.9z"/><circle cx="12" cy="12" r="3"/></svg></button><section id="prefs123Panel" hidden aria-label="Preferencias"><strong>Preferencias</strong><label for="prefs123Language">Idioma</label><select id="prefs123Language"><option value="es" data-no-i18n>Español</option><option value="en" data-no-i18n>English</option><option value="ja" data-no-i18n>日本語</option></select><div class="prefs123Theme"><span>Apariencia</span><span id="prefs123ThemeSlot"></span></div></section>`;head.append(wrapper);wrapper.querySelector('#prefs123ThemeSlot').append(theme);const toggle=wrapper.querySelector('#prefs123Toggle'),panel=wrapper.querySelector('#prefs123Panel'),select=wrapper.querySelector('#prefs123Language');select.value=lang;const close=()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');};toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));};select.onchange=()=>setLanguage(select.value);document.addEventListener('click',e=>{if(!e.composedPath().includes(wrapper))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();toggle.focus();}});setLanguage(lang);observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')textNode(r.target);else if(r.type==='attributes')attrNode(r.target);else for(const n of r.addedNodes)walk(n);}});observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});const confirmNative=root.confirm.bind(root);root.confirm=s=>confirmNative(translate(s));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(globalThis);
