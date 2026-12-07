import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { Produto } from "../types/produtos";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function dataExtenso(data?: string) {
  if (!data) return "";
  const d = new Date(data);
  if (isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

type Props = {
  item: Produto | null;
  onFechar: () => void;
  onEnviar: (dados: { nome: string; contato: string; detalhe: string }) => void;
  enviando?: boolean;
};

export default function DetalheObjeto({ item, onFechar, onEnviar, enviando }: Props) {
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [detalhe, setDetalhe] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});

  function limpar() {
    setNome("");
    setContato("");
    setDetalhe("");
    setErros({});
  }

  function fechar() {
    limpar();
    onFechar();
  }

  function enviar() {
    const novos: Record<string, string> = {};
    if (!nome.trim()) novos.nome = "Nome é obrigatório";
    if (!contato.trim()) novos.contato = "Contato é obrigatório";
    if (!detalhe.trim()) novos.detalhe = "Descreva algo que prove que o objeto é seu";
    setErros(novos);
    if (Object.keys(novos).length > 0) return;

    onEnviar({ nome: nome.trim(), contato: contato.trim(), detalhe: detalhe.trim() });
    limpar();
  }

  if (!item) return null;

  const devolvido = item.status === "DEVOLVIDO";

  return (
    <Modal visible={!!item} transparent animationType="slide" onRequestClose={fechar}>
      <View style={s.fundo}>
        <View style={s.caixa}>
          <View style={s.alca} />

          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

            {item.imagemUrl ? (
              <Image source={{ uri: item.imagemUrl }} style={s.img} />
            ) : (
              <View style={[s.img, s.semImg]} />
            )}

            <View style={s.tag}>
              <Text style={s.tagTexto}>{(item.categoria ?? "").toUpperCase()}</Text>
            </View>

            <Text style={s.titulo}>{item.nome}</Text>

            <View style={s.campo}>
              <Text style={s.campoRotulo}>ENCONTRADO EM</Text>
              <Text style={s.campoValor}>{item.encontradoEm}</Text>
            </View>

            <View style={s.campo}>
              <Text style={s.campoRotulo}>DATA</Text>
              <Text style={s.campoValor}>{dataExtenso(item.dataEncontrado)}</Text>
            </View>

            <View style={[s.badge, devolvido && s.badgeDevolvido]}>
              <Text style={[s.badgeTexto, devolvido && s.badgeTextoDevolvido]}>
                {devolvido ? "Devolvido" : "Aguardando dono"}
              </Text>
            </View>

            <View style={s.divisor} />

            <Text style={s.eyebrow}>ISSO É SEU?</Text>
            <Text style={s.subtitulo}>Solicitar como possível dono</Text>
            <Text style={s.texto}>
              A secretaria confere seus dados e entra em contato para combinar a retirada.
            </Text>

            <Text style={s.rotulo}>Seu nome completo *</Text>
            <TextInput
              style={s.input}
              placeholder="Ex.: Maria Oliveira"
              placeholderTextColor="#6b6880"
              value={nome}
              onChangeText={setNome}
            />
            {erros.nome ? <Text style={s.erro}>{erros.nome}</Text> : null}

            <Text style={s.rotulo}>Contato (e-mail ou telefone) *</Text>
            <TextInput
              style={s.input}
              placeholder="Ex.: maria@email.com"
              placeholderTextColor="#6b6880"
              value={contato}
              onChangeText={setContato}
              autoCapitalize="none"
            />
            {erros.contato ? <Text style={s.erro}>{erros.contato}</Text> : null}

            <Text style={s.rotulo}>Algum detalhe que só o dono saberia</Text>
            <TextInput
              style={[s.input, s.multilinha]}
              placeholder="Ex.: uma das chaves é do cadeado da bicicleta"
              placeholderTextColor="#6b6880"
              value={detalhe}
              onChangeText={setDetalhe}
              multiline
            />
            {erros.detalhe ? <Text style={s.erro}>{erros.detalhe}</Text> : null}

            <View style={s.botoes}>
              <Pressable style={s.botaoCancelar} onPress={fechar}>
                <Text style={s.botaoCancelarTexto}>Cancelar</Text>
              </Pressable>

              <Pressable style={s.botaoEnviar} onPress={enviar} disabled={enviando}>
                <Text style={s.botaoEnviarTexto}>{enviando ? "Enviando..." : "Enviar"}</Text>
              </Pressable>
            </View>

          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
const s = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  caixa: {
    backgroundColor: "#14111f",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: "92%",
  },
  alca: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3a3350",
    marginBottom: 12,
  },
  img: {
    width: "100%",
    height: 180,
    borderRadius: 14,
  },
  semImg: {
    backgroundColor: "#1b1729",
  },
  tag: {
    alignSelf: "flex-start",
    borderColor: "#7c3aed",
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 14,
  },
  tagTexto: {
    color: "#c4b5fd",
    fontSize: 10,
    letterSpacing: 1,
    fontFamily: "Inter_600SemiBold",
  },
  titulo: {
    color: "#fff",
    fontSize: 22,
    fontFamily: "Inter_800ExtraBold",
    marginTop: 10,
    marginBottom: 16,
  },
  campo: {
    backgroundColor: "#0b0813",
    borderColor: "#241f33",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  campoRotulo: {
    color: "#6b6880",
    fontSize: 10,
    letterSpacing: 1,
    fontFamily: "Inter_600SemiBold",
  },
  campoValor: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    marginTop: 3,
  },
  badge: {
    alignSelf: "flex-start",
    borderColor: "#7c3aed",
    borderWidth: 1,
    backgroundColor: "#1d1432",
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 4,
  },
  badgeDevolvido: {
    borderColor: "#3eb86b",
    backgroundColor: "#0f2a1a",
  },
  badgeTexto: {
    color: "#c4b5fd",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  badgeTextoDevolvido: {
    color: "#4ade80",
  },
  divisor: {
    height: 1,
    backgroundColor: "#241f33",
    marginVertical: 18,
  },
  eyebrow: {
    color: "#a855f7",
    fontSize: 10,
    letterSpacing: 2,
    fontFamily: "Inter_600SemiBold",
  },
  subtitulo: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Inter_800ExtraBold",
    marginTop: 4,
  },
  texto: {
    color: "#9a96ad",
    fontSize: 13,
    lineHeight: 19,
    fontFamily: "Inter_400Regular",
    marginTop: 6,
  },
  rotulo: {
    color: "#c9c6da",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#0b0813",
    borderColor: "#241f33",
    borderWidth: 1,
    borderRadius: 12,
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    paddingHorizontal: 12,
    paddingVertical: 13,
  },
  multilinha: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  erro: {
    color: "#f87171",
    fontSize: 12,
    marginTop: 4,
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
    marginBottom: 8,
  },
  botaoCancelar: {
    flex: 1,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#1b1729",
    paddingVertical: 15,
  },
  botaoCancelarTexto: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
  },
  botaoEnviar: {
    flex: 1,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#7c3aed",
    paddingVertical: 15,
  },
  botaoEnviarTexto: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
  },
});