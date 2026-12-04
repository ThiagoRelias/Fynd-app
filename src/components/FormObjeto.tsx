import { useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { buscaCategorias, criaCategoria } from "../service/api";
import type { Categoria, ProdutoResponse } from "../types/produtos";

const CATEGORIAS = ["Eletrônicos", "Documentos", "Roupas", "Acessórios", "Chaves", "Bolsas e mochilas", "Outros"];

function formatarNomeCategoria(nome: string) {
  const limpo = nome.trim();
  if (!limpo) return "";
  return limpo.charAt(0).toUpperCase() + limpo.slice(1);
}

function mesclarCategorias(lista: string[]) {
  const mapa = new Map<string, string>();
  lista.forEach((nome) => {
    const chave = nome.trim().toLowerCase();
    if (chave && !mapa.has(chave)) mapa.set(chave, formatarNomeCategoria(nome));
  });
  return Array.from(mapa.values());
}

type Props = {
  visivel: boolean;
  onFechar: () => void;
  onSalvar: (dados: ProdutoResponse) => void;
  salvando: boolean;
};

function dataParaIso(texto: string) {
  const partes = texto.split("/");
  if (partes.length !== 3) return null;
  const [dia, mes, ano] = partes.map(Number);
  const d = new Date(ano, mes - 1, dia);
  if (isNaN(d.getTime()) || d.getDate() !== dia || ano < 2000) return null;
  return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export default function FormObjeto({ visivel, onFechar, onSalvar, salvando }: Props) {
  const [nome, setNome] = useState("");
  const [local, setLocal] = useState("");
  const [categoria, setCategoria] = useState("");
  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [categorias, setCategorias] = useState(CATEGORIAS);
  const [novaAberta, setNovaAberta] = useState(false);
  const [novaCategoria, setNovaCategoria] = useState("");
  const [erroCategoria, setErroCategoria] = useState("");
  const [salvandoCategoria, setSalvandoCategoria] = useState(false);

  useEffect(() => {
    if (!visivel) return;

    let ativo = true;

    buscaCategorias()
      .then((lista: Categoria[] | null) => {
        if (!ativo || !Array.isArray(lista)) return;
        setCategorias(mesclarCategorias([...CATEGORIAS, ...lista.map((c) => c.nome)]));
      })
      .catch(() => {
        // sem conexão o modal continua com as categorias padrão
      });

    return () => {
      ativo = false;
    };
  }, [visivel]);

  function limpar() {
    setNome("");
    setLocal("");
    setCategoria("");
    setData("");
    setDescricao("");
    setImagemUrl("");
    setErros({});
    setNovaAberta(false);
    setNovaCategoria("");
    setErroCategoria("");
  }

  async function adicionarCategoria() {
    const nome = formatarNomeCategoria(novaCategoria);

    if (!nome) {
      setErroCategoria("Digite o nome da categoria");
      return;
    }

    setSalvandoCategoria(true);
    setErroCategoria("");

    try {
      const criada: Categoria | null = await criaCategoria(nome);
      const nomeFinal = formatarNomeCategoria(criada?.nome ?? nome);
      setCategorias((atuais) => mesclarCategorias([...atuais, nomeFinal]));
      setCategoria(nomeFinal);
      setNovaAberta(false);
      setNovaCategoria("");
    } catch {
      setErroCategoria("Não foi possível criar a categoria");
    } finally {
      setSalvandoCategoria(false);
    }
  }

  function fechar() {
    if (salvando) return;
    limpar();
    onFechar();
  }

  function salvar() {
    const NovosErros: Record<string, string> = {};
    if (!nome.trim()) NovosErros.nome = "Nome é Obrigatório";
    if (!categoria) NovosErros.categoria = "Escolha uma categoria";
    if (!local.trim()) NovosErros.local = "Local é obrigatório";
    const iso = dataParaIso(data.trim());
    if (!iso) NovosErros.data = "use o formato dd/mm/aaaa";
    setErros(NovosErros);
    if (Object.keys(NovosErros).length > 0) return;

    onSalvar({
      nome: nome.trim(),
      descricao: descricao.trim(),
      quantidade: "1",
      categoria,
      encontradoEm: local.trim(),
      status: "AGUARDANDO_DONO",
      dataEncontrado: iso as string,
      imagemUrl: imagemUrl.trim(),
    });
    limpar();
  } 

  return (
    <Modal visible={visivel} transparent animationType="slide" onRequestClose={fechar}>
      <View style={s.fundo}>
        <View style={s.caixa}>
          <View style={s.topo}>
            <View>
              <Text style={s.eyebrow}>NOVO OBJETO</Text>
              <Text style={s.titulo}>cadastrar Objeto</Text>
            </View>
            <Pressable onPress={fechar}>
              <Text style={s.fechar}>X</Text>
            </Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <Text style={s.rotulo}>Nome do Objeto</Text>
              <TextInput
                  style={s.input}
                  placeholder="Ex: Fones de ouvido sem fio"
                  placeholderTextColor="#6b6880"
                  value={nome}
                  onChangeText={setNome}
              />
              {erros.nome ? <Text style={s.erro}>{erros.nome}</Text> : null}

              <Text style={s.rotulo}>categoria</Text>
                <View style={s.chips}>
                {categorias.map((c) => {
                  const ativo = c === categoria;
                  return (
                     <Pressable
                        key={c}
                        onPress={() => setCategoria(c)}
                        style={[s.chip, ativo && s.chipAtivo]}
                         >
                        <Text style={[s.chipTexto, ativo && s.chipTextoAtivo]}>{c}</Text>
                        </Pressable>
                  );
                })}
                  <Pressable
                    onPress={() => {
                      setNovaAberta(true);
                      setErroCategoria("");
                    }}
                    style={[s.chip, s.chipNova]}
                  >
                    <Text style={[s.chipTexto, s.chipNovaTexto]}>+ Nova</Text>
                  </Pressable>
              </View>

              {novaAberta ? (
                <View style={s.novaCaixa}>
                  <TextInput
                    style={s.input}
                    placeholder="Nome da nova categoria"
                    placeholderTextColor="#6b6880"
                    value={novaCategoria}
                    onChangeText={setNovaCategoria}
                    maxLength={30}
                    autoFocus
                  />
                  {erroCategoria ? <Text style={s.erro}>{erroCategoria}</Text> : null}
                  <View style={s.novaBotoes}>
                    <Pressable
                      style={s.novaCancelar}
                      onPress={() => {
                        setNovaAberta(false);
                        setNovaCategoria("");
                        setErroCategoria("");
                      }}
                    >
                      <Text style={s.novaCancelarTexto}>Cancelar</Text>
                    </Pressable>
                    <Pressable
                      style={s.novaAdicionar}
                      onPress={adicionarCategoria}
                      disabled={salvandoCategoria}
                    >
                      <Text style={s.novaAdicionarTexto}>
                        {salvandoCategoria ? "Criando..." : "Adicionar"}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ) : null}

              {erros.categoria ? <Text style={s.erro}>{erros.categoria}</Text> : null}

              <Text style={s.rotulo}>Data que foi encontrado</Text>
              <TextInput
                style={s.input}
                placeholder="dd/mm/aaaa"
                placeholderTextColor="#6b6880"
                value={data}
                onChangeText={setData}
                keyboardType="numbers-and-punctuation"
            />
            {erros.data ? <Text style={s.erro}>{erros.data}</Text> : null }

            <Text style={s.rotulo}>importar imagem </Text>
            <TextInput
                style={s.input}
                placeholder="Adicione a url da imagem"
                placeholderTextColor="#6b6880"
                value={imagemUrl}
                onChangeText={setImagemUrl}
                autoCapitalize="none"
            />
                <Text style={s.rotulo}>Local onde foi encontrado</Text>
                <TextInput
                    style={s.input}
                    placeholder="Ex.: Cantina, bloco B..."
                    placeholderTextColor="#6b6880"
                    value={local}
                    onChangeText={setLocal}
                />
                {erros.local ? <Text style={s.erro}>{erros.local}</Text> : null}
            <Text style={s.rotulo}>Descrição</Text>
            <TextInput 
                style={[s.input, s.multilinha]}
                placeholder="Cor, marca, detalhes que ajudem o dono a reconhecer..."
                placeholderTextColor="#6b6880"
                value={descricao}
                onChangeText={setDescricao}
                multiline
            />
          </ScrollView>
           <View style={s.botoes}>
                <Pressable style={s.botaoCancelar} onPress={fechar}>
                  <Text style={s.botaoCancelarTexto}>Cancelar</Text>
                    </Pressable>
                        <Pressable style={s.botaoSalvar} onPress={salvar} disabled={salvando}>
                            <Text style={s.botaoSalvarTexto}>{salvando ? "Salvando..." : "Salvar"}</Text>
                        </Pressable>
                     </View>
                 </View>
             </View>
         </Modal>
 );
}
const s = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "flex-end"
    },
    caixa: {
        backgroundColor: "#14111f",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: "90%",
    },
    topo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 16
    },
    eyebrow: {
        color: "#a855f7",
        fontSize: 13,
        letterSpacing: 2,
        fontFamily: "Inter_600SemiBold",
    },
    titulo: {
        color: "#fff",
        fontSize: 13,
        fontFamily: "Inter_800ExtraBold",
        marginBottom: 2,
    },
    fechar: {
        color: "#c9c6da",
        fontSize: 12,
        fontFamily: "Inter_600SemiBold",
        marginTop: 14,
        marginBottom: 6,
    },
    rotulo: {
        color: "#c9c6da",
        fontSize: 16,
    },
    input: {
        backgroundColor: "#0b0813",
        borderColor: "#241f33",
        borderWidth: 1,
        borderRadius: 10,
        color: "#fff",
        fontSize: 14,
        fontFamily: "Inter_400Regular",
        paddingHorizontal: 12,
        paddingVertical: 12
    },
    erro: {
        color: "#f87171",
        fontSize: 12,
        marginBottom: 4,
    },
    chips: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },  
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 99,
        backgroundColor: "#0b0813",
        borderColor: "#262136",
        borderWidth: 1,
    },
    chipAtivo: {
        backgroundColor: "#7c3aed",
        borderColor: "#7c3aed",
    },
    chipTexto: {
        color: "#9C94AE",
        fontSize: 12,
        fontFamily: "Inter_400Regular",
    },
    chipTextoAtivo: {
        color: "#fff",
        fontFamily: "Inter_600SemiBold",
    },
    chipNova: {
        borderStyle: "dashed",
        borderColor: "#7c3aed",
    },
    chipNovaTexto: {
        color: "#c4b5fd",
    },
    novaCaixa: {
        marginTop: 10,
        gap: 8,
    },
    novaBotoes: {
        flexDirection: "row",
        gap: 8,
    },
    novaCancelar: {
        flex: 1,
        alignItems: "center",
        borderRadius: 10,
        backgroundColor: "#1b1729",
        paddingVertical: 10,
    },
    novaCancelarTexto: {
        color: "#fff",
        fontSize: 12,
        fontFamily: "Inter_600SemiBold",
    },
    novaAdicionar: {
        flex: 1,
        alignItems: "center",
        borderRadius: 10,
        backgroundColor: "#7c3aed",
        paddingVertical: 10,
    },
    novaAdicionarTexto: {
        color: "#fff",
        fontSize: 12,
        fontFamily: "Inter_600SemiBold",
    },
    multilinha: {
        minHeight: 80,
        textAlignVertical: "top",
    }, 
    botoes: {
        flexDirection: "row",
        gap: 10,
        marginTop: 16
    },
    botaoCancelar: {
        flex: 1,
        alignItems: "center",
        borderRadius: 12,
        backgroundColor: "#1b1729",
        paddingVertical: 14
    },
    botaoCancelarTexto: {
        color: "#fff",
        fontFamily : "Inter_600SemiBold",

    },
    botaoSalvar: {
        flex: 1,
        alignItems: "center",
        borderRadius: 12,
        backgroundColor: "#7c3aed",
        paddingVertical: 14
    },
    botaoSalvarTexto : {
        color: "#fff",
        fontFamily : "Inter_600SemiBold",
    }
});
