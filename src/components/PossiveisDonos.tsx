import { useRef } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Text, View, } from "react-native";
import type { Produto } from "../types/produtos";

type Props = {
  item: Produto | null;
  carregando?: boolean;
  onFechar: () => void;
};

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatarData(data?: string) {
  if (!data) return "";
  const d = new Date(data);
  if (isNaN(d.getTime())) return "";
  const dia = String(d.getDate()).padStart(2, "0");
  return `${dia} ${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

export default function PossiveisDonos({ item, carregando = false, onFechar }: Props) {
  const ultimoItem = useRef<Produto | null>(null);
  if (item) ultimoItem.current = item;

  const atual = item ?? ultimoItem.current;
  const donos = atual?.possiveisDonos ?? [];

  return (
    <Modal
      visible={!!item}
      transparent
      animationType="slide"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <View style={s.fundo}>
        <View style={s.caixa}>
          <View style={s.alca} />

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={s.eyebrow}>POSSÍVEIS DONOS</Text>
            <Text style={s.titulo}>{atual?.nome ?? ""}</Text>

            {carregando ? (
              <ActivityIndicator color="#a855f7" style={s.loading} />
            ) : (
              <>
                <Text style={s.subtitulo}>
                  {donos.length === 0
                    ? "Nenhuma solicitação recebida"
                    : `${donos.length} solicitaç${donos.length === 1 ? "ão" : "ões"} recebida${
                        donos.length === 1 ? "" : "s"
                      }`}
                </Text>

                {console.log("donos", donos)}

                {donos.length === 0 ? (
                  <Text style={s.vazio}>
                    Ainda não há ninguém se dizendo dono deste objeto.
                  </Text>
                ) : (
                  donos.map((dono) => (
                    <View key={dono.id} style={s.card}>
                      <Text style={s.nome}>{dono.nome}</Text>
                      <Text style={s.contato}>{dono.contato}</Text>
                      <Text style={s.descricao}>{dono.descricao}</Text>
                      <Text style={s.data}>{formatarData(dono.dataSolicitacao)}</Text>
                    </View>
                  ))
                )}
              </>
            )}
          </ScrollView>

          <Pressable style={s.botao} onPress={onFechar}>
            <Text style={s.botaoTexto}>Fechar</Text>
          </Pressable>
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
    padding: 20,
    maxHeight: "90%",
  },
  alca: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3a3350",
    marginBottom: 14,
  },
  eyebrow: {
    color: "#a855f7",
    fontSize: 10,
    letterSpacing: 2,
    fontFamily: "Inter_600SemiBold",
  },
  titulo: {
    color: "#fff",
    fontSize: 22,
    fontFamily: "Inter_800ExtraBold",
    marginTop: 4,
  },
  subtitulo: {
    color: "#9a96ad",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
    marginBottom: 16,
  },
  loading: {
    marginVertical: 32,
  },
  vazio: {
    color: "#9a96ad",
    textAlign: "center",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginVertical: 24,
  },
  card: {
    backgroundColor: "#0b0813",
    borderColor: "#241f33",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  nome: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  contato: {
    color: "#a855f7",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  descricao: {
    color: "#c9c6da",
    fontSize: 13,
    lineHeight: 19,
    fontFamily: "Inter_400Regular",
    marginTop: 8,
  },
  data: {
    color: "#6b6880",
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 8,
  },
  botao: {
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#7c3aed",
    paddingVertical: 15,
    marginTop: 8,
  },
  botaoTexto: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
  },
});