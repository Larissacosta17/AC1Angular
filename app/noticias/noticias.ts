import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-noticias',
  imports: [FormsModule],
  templateUrl: './noticias.html',
  styleUrl: './noticias.css'
})
export class Noticias {
  noticias = [
    {
      titulo: 'Poluição no Brasil',
      autor: 'Bolsonaro',
      data: '12 de novembro',
      conteudo: 'As florestas tropicais de Brasil e Indonésia já passavam por desmatamentos no final do século 19 e início do século 20, para produção de borracha, tabaco e outros. Mas o desmatamento começou para valer por volta de 1950, incluindo pecuária, extração de madeira e plantações de óleo de palma", diz o estudo publicado pelo Carbon Brief. Conforme a pesquisa, o Brasil emitiu 112,9 bilhões de toneladas de CO2 (GtCO2) desde 1850. Mais de 85% desse volume estaria associado à derrubada de florestas. Dos 20 maiores poluidores, o Brasil lidera na categoria desmatamento e emissões associadas ao uso da terra. O estudo aponta ainda que Alemanha e Reino Unido respondem por 4% e 3% do total histórico de emissões, respectivamente. Mas esse percentual não leva em conta a poluição que eles causaram no exterior, no período em que colonizaram nações. Portanto, a responsabilidade histórica deles pode ser muito maior do que os números revelam.',
      like: false,
      contador: 0
      
    },
    {
      titulo: 'Taxação do Visto Americano',
      autor: 'Donald Trump',
      data: '2 de julho',
      conteudo: 'O governo dos EUA também aprovou, em julho, uma taxa extra de US$ 250 (cerca de R$ 1.390) para emitir o visto. Não há previsão de quando a nova taxa começa a valer. O valor total, que hoje é de US$ 185 (R$ 1.028), subiria para US$ 435 (R$ 2.419) com a nova taxa. A cobrança, chamada Visa Integrity Fee, faz parte do pacote “One Big Beautiful Bill”, sancionado pelo presidente dos EUA, Donald Trump. Em alguns casos, a taxa pode ser reembolsada. No entanto, o governo americano ainda não divulgou a data de implementação da nova taxa.',
      like: false,
      contador: 0
    
    },
    {
      titulo: 'Lavrov e Rubio se encontrarão na ONU em meio à guerra na Ucrânia',
      autor: 'Caio Ramos',
      data: '19 de Setembro',
      conteudo: '“Estamos esperando o primeiro encontro (entre Lavrov e o secretário de Estado dos EUA) desde 2021”, disse Vasily Nebenzya, representante Permanente da Rússia nas Nações Unidas, em entrevista ao canal de televisão Rossiya-24. Neste ano, a assembleia será marcada pelo aniversário de 80 anos das Nações Unidas, criada em 1945, por ocasião da assinatura da Carta de São Francisco. Além dos entraves para um possível cessar-fogo, o encontro entre Lavrov e Rúbio acontece após o anúncio do 19º pacote de sanções econômicas da UE, incluindo a taxação do petróleo russo.',
     like: false,
      contador: 0
      
      
    }
  ];

     comentario: string = '';

 
 lista: string[] = [];
      adicionarItem(event: any) {
      this.lista.push(event.target.value);
      event.target.value = '';
      }


}
