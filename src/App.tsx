import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import "./App.css";
import ico_webpage from "./assets/ico_webpage.png";
import mockupAiagent from "./assets/mockup_aiagent.png";
import mockupPhotomamire from "./assets/mockup_photomamire.png";
import mockupCorekaraweb from "./assets/mockup_corekaraweb.png";
import mockupPortfolio from "./assets/mockup_portfolio.png";
import ojisanai_eyecatch from "./assets/ojisanai_eyecatch.jpg";
import profile from "./assets/profile.jpg";
import "./reset.css";

type MailtoUiApp = {
  listenForClickOnLink?: () => void;
};

function DetailAccordion({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);

  const setBlockHeight = (open: boolean) => {
    const detailBlock = blockRef.current;
    if (!detailBlock) {
      return;
    }
    detailBlock.style.height = open ? `${detailBlock.scrollHeight}px` : "0";
  };

  const toggleOpen = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    setBlockHeight(nextOpen);
  };

  const handleClose = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    setBlockHeight(false);
  };

  return (
    <div className="detail">
      <p className="btn" onClick={toggleOpen}>
        もっと詳しく<span className="arrow">↓</span>
      </p>
      <div ref={blockRef} className={`detail-block${isOpen ? " is-open" : ""}`}>
        {children}
        <a className="close" href="#" onClick={handleClose}>
          閉じる
        </a>
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    const mailtouiApp = (window as Window & { mailtouiApp?: MailtoUiApp }).mailtouiApp;
    mailtouiApp?.listenForClickOnLink?.();
  }, []);

  return (
    <>
      <main>
        <div className="top main-inner">
          <div className="top-inner">
            <div className="fv">
              <p className="sub">Hideki Murakami - PORTFOLIO 2027</p>
              <h1>
                <span className="wow animated fadeInLeft" data-wow-delay="0.3s">
                  Engineer
                </span>
                <br />
                <span className="wow animated fadeInLeft" data-wow-delay="0.7s">
                  in Training.
                </span>
              </h1>
              <div className="badgelist">
                <div className="badge">Web制作実務</div>
                <span>＋</span>
                <div className="badge">障害福祉</div>
                <span>＋</span>
                <div className="badge">ITシステム科</div>
              </div>
              <div className="txt">
                <p>
                  福祉の現場を知るエンジニアとして、 テクノロジーで社会課題を解決することを目指しています。
                  <br />
                  現場の課題抽出から設計・開発・公開・運用、そして集客まで、一気通貫で担えるのが強みです。
                  <br />
                  <span className="sub">※ 本サイトは2027年3月時点の完成形を想定して制作しています（2026年12月現在制作中）</span>
                </p>
              </div>
            </div>
            <div className="appeal">
              <div className="sc box wow animated fadeInUp" data-wow-delay="1.2s">
                <div className="snum">
                  <span className="aca">13年+</span>
                </div>
                <div className="slbl">WordPress実務経験（オリジナルテーマ開発・SEO・コンテンツ作成）</div>
              </div>
              <div className="sc box wow animated fadeInUp" data-wow-delay="1.7s">
                <div className="snum">
                  <span className="acb">7年+</span>
                </div>
                <div className="slbl">障害福祉の現場（3事業所）でWeb制作・職業指導員に従事</div>
              </div>
              <div className="sc box wow animated fadeInUp" data-wow-delay="2.3s">
                <div className="snum">
                  <span className="acc">30+</span>
                </div>
                <div className="slbl">保有資格・認定数（IT・ビジネス・法律・金融 など）</div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile main-inner">
          <div className="profile-inner">
            <p className="sub">MY PROFILE</p>
            <h1 className="wow animated fadeInLeft">プロフィール</h1>
            <div className="txt">「私」という人間と、仕事で心がけていることを紹介します。</div>
            <div className="contents">
              <div className="img">
                <img className="sc box wow animated fadeInUp" src={profile} alt="" />
              </div>
              <div className="txt sc box wow animated fadeInRight">
                <p>
                  1979年に奈良県で誕生。千葉県に引っ越し中学2年生まで過ごす。そして再び奈良県へ。
                  <br />
                  <br />
                  高校卒業後、１年間の浪人生活の後、立命館大学物理学科に入学。計算物理学という科目でUNIXと出会い、プログラミングを始めました。人生で初めて使った言語はPascal。自宅ではWindows 98のマシンでVisual Basic 6.0を使ってましたが、「WindowsでもPascalしたい！」と思い、出会ったのが「Delphi 6 Personal」という統合開発環境。同じ時期にHTMLとCSSも覚えて、フリーソフト作家として自作ソフトをジオシティーズで公開していました。
                  <br />
                  <br />
                  奈良から滋賀までの遠距離通学と卒業研究がうまく行かず、無事留年、そして中退。就職氷河期のど真ん中の世代ということもあり、20代は本当に厳しかったです・・・
                  <br />
                  <br />
                  コツコツ続けていたWeb制作とプログラミングのスキルを生かして、キチンとした仕事に就けたのは30代になってから。当時は、WordPressとjQueryが出来れば仕事に困らない感じでした。コンテンツマーケティングにも興味を持ち、フリーランスのクリエイターになり、WebマーケティングやSEOの仕事もはじめました。
                  <br />
                  <br />
                  2026年、生成AIの影響もあり「できることを増やしたい」と思い、公共職業訓練「ITシステム科」の門を叩きました。得意のWeb制作と支援者として勤務していた福祉を掛け合わせて、社会課題を解決できるエンジニアになることを目標としています。
                </p>
              </div>
            </div>
            <div className="mind">
              <h3>～ 仕事で心がけていること ～</h3>
              <div className="mind-inner wow animated fadeInUp">
                <h4>
                  <span>1. 得意なことをやること</span>
                </h4>
                <div className="body">
                  <p>フリーソフト開発で覚えたプログラミングや、WordPressのテーマ開発で身に付けたコーディングの知識を生かすことを第一に考えています。たとえば、デザインは苦手なので、得意な人にお任せすることにしています。お客様に完璧な成果物を提供することを目的としているので、それぞれが得意な分野で責任を持って貢献するのがベストであると考えています。</p>
                </div>
              </div>
              <div className="mind-inner wow animated fadeInUp">
                <h4>
                  <span>2. 勉強すること</span>
                </h4>
                <div className="body">
                  <p>エンジニアとして仕事していくためには、日々の勉強が欠かせないと考えております。気になった技術と出会ったときは、時間のあるときに調べて実装する手間を惜しまないようにしています。Webサイトやソフトウェアの開発に必要な技術だけでなく、世の中にある様々な物に興味を持つことを心がけています。</p>
                </div>
              </div>
              <div className="mind-inner wow animated fadeInUp">
                <h4>
                  <span>3. 親切であること</span>
                </h4>
                <div className="body">
                  <p>結局のところ、仕事を長く続けるには、親切であることが一番重要な気がしています。業務上のちょっとしたコミュニケーションで不快に感じさせないやり取りや、お客様や仕事仲間にふさわしい接し方を心がけるなど、親切であることは奥が深いと思っています。技術に加えて、人間にも興味を持つことが親切であることの第一歩だと考えております。</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="career main-inner">
          <div className="career-inner">
            <p className="sub">CAREER JOURNEY</p>
            <h1 className="wow animated fadeInLeft">Webの現場から、サービス開発の世界へ</h1>
            <div className="txt">
              <p>13年間の実務で培ったWebスキルを土台に、職業訓練でクラウドやサーバーサイド技術を体系的に学習しました。「知っている」から「作れる」へ、一歩ずつ進んでいます。</p>
            </div>
            <div className="timeline">
              <div className="timeline-inner">
                <div className="before2026 timeline-block wow animated fadeInUp">
                  <div className="year">～2026年</div>
                  <div className="contents">
                    <h2>WordPress × SEO × 障害福祉</h2>
                    <p>オリジナルテーマ開発・SEO施策・コンテンツ作成を13年間経験。ユーザー視点のWeb構築とプロジェクトマネジメントを現場で習得しました。うち約6年は障害福祉の事業所に所属し、WordPressテーマ開発やWebライティングを担当しました。その後、就労支援施設にてWeb制作の職業指導員となり、利用者・スタッフの双方と日々接する中で、福祉の現場に本当に必要なものが何かを考え続けてきました。</p>
                    <div className="badgelist">
                      <div className="badge">Web Development</div>
                      <div className="badge">Project Management</div>
                      <div className="badge">WordPress</div>
                      <div className="badge">PHP</div>
                      <div className="badge">JavaScript</div>
                      <div className="badge">SEO</div>
                    </div>
                  </div>
                </div>
                <div className="after2026 timeline-block wow animated fadeInUp">
                  <div className="year">2026年～2027年</div>
                  <div className="contents">
                    <h2>ITシステム科 職業訓練</h2>
                    <p>Java・AWS・Laravel・React・TypeScript・LLMO を体系的に学習。Java Gold SE17・AWS 3冠を取得し、バックエンドとクラウドの基礎を確立しました。学んだ技術は座学で終わらせず、エンジニアとしての技術力を証明するためのポートフォリオとして実装しました。</p>
                    <div className="badgelist">
                      <div className="badge">Java</div>
                      <div className="badge">AWS</div>
                      <div className="badge">Laravel</div>
                      <div className="badge">React</div>
                      <div className="badge">TypeScript</div>
                      <div className="badge">LLMO</div>
                    </div>
                    <div className="whynow">
                      <div className="whynow-inner">
                        <h3>WHY NOW</h3>
                        <p>WordPressでの制作を重ねる中で「作れる範囲」に限界を感じるようになりました。サービス全体を設計・実装できるエンジニアを目指すなら、経験と学ぶ意欲が揃った今が最良の機会だと思い、13年のWeb制作経験を土台に職業訓練で新たな一歩を踏み出しています。</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="portfolio main-inner">
          <div className="portfolio-inner">
            <p className="sub">PORTFOLIO WORKS</p>
            <h1 className="wow animated fadeInLeft">ポートフォリオ作品</h1>
            <div className="txt">
              <p>実務経験と学び直しの成果を、ポートフォリオという形にしました。全てのプロダクトはGitHubにてソースコードを公開しています。</p>
            </div>
            <div className="itemlist">
              <div className="itemlist-inner">
                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <a href="https://hideki-murakami.pro/" target="_blank">
                        <img src={mockupPortfolio} alt="" />
                      </a>
                    </div>
                    <div className="txt">
                      <h2>React＋TypeScript『Engineer in Training』</h2>
                      <p>モダンフロントエンド技術である React と TypeScript で構築したメインポートフォリオです。現在ご覧いただいているWebサイトです。当ポートフォリオ公開のために、新規でVPSを契約し自ら環境構築して動作させています。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>Sass</span>
                        <span>JavaScript</span>
                        <span>React</span>
                        <span>TypeScript</span>
                        <span>Git</span>
                        <span>GitHub</span>
                        <span>さくらのVPS</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="https://github.com/corekaraweb/portofolio_ts" target="_blank">
                            GitHubを見る
                          </a>
                        </div>
                        <div className="viewsite btn">
                          <a href="https://hideki-murakami.pro/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・React・TypeScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>PHP8.4.28</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>未使用</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>
                                さくらのVPS
                                <br />
                                （Rocky Linux 8 / Nginx / メモリ 2GB / SSD 200GB）
                              </td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Gemini 3.5 Flash・Claude Fable5・ChatGPT 5.6-Sol</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>7週間</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>開発したプロダクトを公開するためのメインポートフォリオです。まずは静的HTML・CSSで構築し、技術書で学習しながら段階的にReact化する進め方を取りました。TypeScriptによる静的な型付けや、コンポーネントの分割を意識して設計しました。コンテンツの草案はClaudeと壁打ちして作り、最終文言は自分で決めました。インフラはさくらのVPSを採用。OSとしてRocky Linux 8を導入しました。その中で、Let's EncryptによるSSL対応や、Nginx、PHPが動作する環境を構築しました。このReactサイトの静的配信と、アクセス解析プログラムの動作させています。技術と知識を知ってもらうために、Webサイトの機能やデザインといった雰囲気だけを作るのではなく、しっかりとしたコンテンツとなることを意識しました。</p>
                      </div>
                    </div>
                  </DetailAccordion>
                </div>
                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <a href="https://corekara-web.net/" target="_blank">
                        <img src={mockupCorekaraweb} alt="" />
                      </a>
                    </div>
                    <div className="txt">
                      <h2>WordPressオリジナルサイト『コレカラウェブ』</h2>
                      <p>フリーランスのクリエイターとして営業用に活用しているWebサイトです。オリジナルテーマとして開発し、マルチデバイスでの閲覧を前提としたUIと、管理画面上からの更新のしやすさを考慮しながら開発しました。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>Sass</span>
                        <span>JavaScript</span>
                        <span>WordPress</span>
                        <span>PHP</span>
                        <span>MariaDB</span>
                        <span>Git</span>
                        <span>GitHub</span>
                        <span>エックスサーバー</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="https://github.com/corekaraweb/corekaraweb_wp" target="_blank">
                            GitHubを見る
                          </a>
                        </div>
                        <div className="viewsite btn">
                          <a href="https://corekara-web.net/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・JavaScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>PHP8.3.37</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>MariaDB 10.5.x</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>エックスサーバー（スタンダード）</td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Gemini 3.5 Flash・Claude Fable5・ChatGPT 5.6-Sol</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>2か月</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>2016年に公開してから、事業内容に合わせてWebサイト全体のリニューアルを続けてきたWebサイトです。当サイト専用のWordPressテーマを開発し、公開から運用まで10年近く続けています。トップページはファーストビューとナビゲーションのみコンテンツとして実装し、サイドバーを模したフッタリンクから各ページへ遷移できるようにしています。メインのコンテンツはテキストですが、生成AIで制作したシンボルアイコンもサービス内容やスキルの紹介コンテンツで活用しています。制作実績はカスタム投稿タイプです。管理画面上からのモックアップ画像やテキストコンテンツの更新を容易にしています。営業用サイトですが押し売り感を出しすぎないようにすることを心掛けて制作しました。</p>
                      </div>
                    </div>
                  </DetailAccordion>
                </div>

                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <a href="https://photo-mamire.jp/" target="_blank">
                        <img src={mockupPhotomamire} alt="" />
                      </a>
                    </div>
                    <div className="txt">
                      <h2>WordPressオリジナルブログ『写真まみれ』</h2>
                      <p>WordPressのオリジナルテーマで開発した写真ブログです。開発や更新のしやすさを重視し、クラシックテーマで構築しました。斜めに傾けたサムネイルリストの疑似的スクロールや、タグ指定による検索など、UI演出とクエリ制御の両面で工夫しました。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>Sass</span>
                        <span>JavaScript</span>
                        <span>WordPress</span>
                        <span>PHP</span>
                        <span>MariaDB</span>
                        <span>Git</span>
                        <span>GitHub</span>
                        <span>エックスサーバー</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="https://github.com/corekaraweb/photomamire_wp" target="_blank">
                            GitHubを見る
                          </a>
                        </div>
                        <div className="viewsite btn">
                          <a href="https://photo-mamire.jp/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・JavaScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>PHP8.3.37</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>MariaDB 10.5.x</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>エックスサーバー（スタンダード）</td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Gemini 3.5 Flash・Claude Fable5・ChatGPT 5.6-Sol</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>4週間</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>趣味で撮影した写真を公開している、WordPressのオリジナルテーマで構築した写真ブログです。トップページおよびアーカイブページにおいて、サムネイルのリストを斜めに傾けており、その状態で疑似的なスクロールを実装しています。このあたりのJavaScriptによる実装が、当作品の山場です。Cursorによるアシストにも助けられました。 ハンバーガーアイコンとしてハンバーガーのアニメーション画像を使うといった遊び心も出してみました。search.phpのメインクエリを改変し、直感的な検索も可能になっています。プロフィールや使用機材、お問い合わせフォーム（Contact Form 7）ページもしっかりと作り、完成したメディアとして構築することを目指しました。</p>
                      </div>
                    </div>
                  </DetailAccordion>
                </div>
                {/*
                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <img src="https://placehold.jp/1800x1200.png" alt="" />
                    </div>
                    <div className="txt">
                      <h2>Laravel＋React『HubCare』</h2>
                      <p>福祉施設の支援の現場で、ヒヤリハットや利用者様の様子の変化をスタッフと共有し記録を蓄積できる、社内Webアプリケーションシステムです。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>PHP</span>
                        <span>Laravel</span>
                        <span>React</span>
                        <span>TypeScript</span>
                        <span>MariaDB</span>
                        <span>GitHub</span>
                        <span>AWS</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="#">GitHubを見る</a>
                        </div>
                        <div className="viewsite btn">
                          <a href="http://ec2-15-168-196-144.ap-northeast-3.compute.amazonaws.com/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・JavaScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>PHP8.5.9（Laravel）</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>MariaDB（AWS RDS）</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>AWS（AWS EC2 / Amazon Linux 2023 / Apache）</td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Gemini 3.5 Flash・Claude Fable5・ChatGPT 5.6-Sol</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>X週間</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>現在開発中！</p>
                      </div>
                    </div>
                    <div className="assets"></div>
                  </DetailAccordion>
                </div>
                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <img src="https://placehold.jp/1800x1200.png" alt="" />
                    </div>
                    <div className="txt">
                      <h2>Java＋Spring Boot『ShareCare』</h2>
                      <p>福祉施設や事務所にある備品（車椅子・タブレット・公用車など）を「誰が・いつから・いつまで」借りているかを記録・管理する簡易システムです。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                        <span>Java</span>
                        <span>Spring Boot</span>
                        <span>Database</span>
                        <span>Maven</span>
                        <span>GitHub</span>
                        <span>さくらのVPS</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="#">GitHubを見る</a>
                        </div>
                        <div className="viewsite btn">
                          <a href="https://sharecare.hideki-murakami.pro/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・JavaScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>Java（Spring Boot）</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>MariaDB 10.5.x</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>
                                さくらのVPS
                                <br />
                                （Rocky Linux 8 / Nginx / メモリ 1GB / SSD 100GB）
                              </td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Gemini 3.5 Flash・Claude Fable5・ChatGPT 5.6-Sol</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>X週間</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>現在開発中！</p>
                      </div>
                    </div>
                  </DetailAccordion>
                </div>
                */}
                <div className="item wow animated fadeInUp">
                  <div className="contents">
                    <div className="img">
                      <a href="https://oreflix.hideki-murakami.pro" target="_blank">
                        <img src={mockupAiagent} alt="" />
                      </a>
                    </div>
                    <div className="txt">
                      <h2>【番外編】AIエージェント開発『Oreflix』</h2>
                      <p>YouTubeの複数のマイリストを同時に表示してサイト上で動画を閲覧できるNetflixライクな動画閲覧サイトです。</p>
                      <div className="tags">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>PHP</span>
                        <span>JavaScript</span>
                        <span>Git</span>
                        <span>GitHub</span>
                        <span>Claude Code</span>
                        <span>さくらのVPS</span>
                      </div>
                      <div className="btn-area">
                        <div className="github btn">
                          <a href="https://github.com/corekaraweb/oreflix_claude" target="_blank">
                            GitHubを見る
                          </a>
                        </div>
                        <div className="viewsite btn">
                          <a href="https://oreflix.hideki-murakami.pro/" target="_blank">
                            サイトを見る
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DetailAccordion>
                    <div className="detail-block-inner">
                      <div className="left">
                        <table>
                          <tbody>
                            <tr>
                              <th>フロントエンド</th>
                              <td>HTML5・CSS3・Sass・JavaScript</td>
                            </tr>
                            <tr>
                              <th>バックエンド</th>
                              <td>PHP8.4.28</td>
                            </tr>
                            <tr>
                              <th>データベース</th>
                              <td>未使用</td>
                            </tr>
                            <tr>
                              <th>インフラ</th>
                              <td>
                                さくらのVPS
                                <br />
                                （Rocky Linux 8 / Nginx / メモリ 2GB / SSD 200GB）
                              </td>
                            </tr>
                            <tr>
                              <th>開発ツール</th>
                              <td>Cursor Pro・Git・GitHub</td>
                            </tr>
                            <tr>
                              <th>生成AI活用</th>
                              <td>Claude Code</td>
                            </tr>
                            <tr>
                              <th>制作期間</th>
                              <td>4日間</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="right">
                        <h3>工夫したところ</h3>
                        <p>Claude Codeを活用したWebアプリケーションです。YouTubeには複数の再生リストを同時に表示するUIはありませんが、Oreflixでは、公開されている再生リストであれば、いくつでも登録でき、サムネイルのリストとしてページ内に複数表示させることが可能です。YouTubeのAPIと再生リストの登録はパスワード制限された専用の管理画面で行います。マウスのドラッグアンドドロップで再生リストの並び替えや、再生リスト名の編集機能など、機能とデザインの両面で使いやすいアプリケーションになっています。特別な指示がなくても、再生リストのキャッシュ機能をデフォルトで搭載するなど、AIエージェントの優秀さを実感できました。今後はClaude Codeやモデルの進歩に応じて、開発者としてもプロンプトによる指示やハーネス設計も改良しながら、より良いWebアプリケーションとして育てていく楽しみも見つけ出すことができました。</p>
                      </div>
                    </div>
                    <div className="assets"></div>
                  </DetailAccordion>
                </div>
                <div className="other  wow animated fadeInUp">
                  <div className="otherInner">
                    <h2>会社員時代の実績</h2>
                    <p>
                      会社員として勤務していたときに、Webコーダーとして携わった実績の一部を紹介します。
                      <br />
                      ※詳細につきましては面接時に詳しくご説明できます。
                    </p>
                    <div className="workList">
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>社会福祉法人（児童系）WordPressサイト</h3>
                          <div className="contents">
                            <p>大阪府内で複数の拠点を持つ認定こども園の公式サイトを制作しました。WordPressのマルチサイト機能を使い、拠点ごとに独立した管理画面を構築しました。申し込み数を制限できる園見学お申込み機能を開発し、これまで電話対応していた園見学希望者の管理の手間を大幅に削減させることができました。</p>
                          </div>
                        </div>
                      </div>
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>オリジナル名刺ECサイト カラーミーショップ</h3>
                          <div className="contents">
                            <p>前職の自社ブランドとして販売していた、オリジナル名刺のECサイトをカラーミーショップで構築しました。制作当時は珍しかったレスポンシブ対応のデザインを取り入れ、Smartyによるテンプレート開発にも力を入れました。ブラウザ上でデザインをプレビューできるツールも開発しましたが、現在は公開停止されています。</p>
                          </div>
                        </div>
                      </div>
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>NPO法人（不動産系）WordPressサイト</h3>
                          <div className="contents">
                            <p>空き家を売りたい人と買いたい人をマッチングしているNPO法人の公式サイトを制作しました。カスタムフィールド・カスタムタクソノミー・カスタム投稿タイプを使い、データベース化した住居一覧機能を開発。地域や価格で検索できるシステムとして構築し、管理画面における物件の登録と、訪問者の物件検索の利便性の両立を実現できました。</p>
                          </div>
                        </div>
                      </div>
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>国立大学（教育系）WordPressサイト</h3>
                          <div className="contents">
                            <p>国立大学に設置している教育系センターの公式サイトを制作しました。研修や講座などを管理画面から投稿し、カテゴリー分類と検索できるシステムを構築しました。WordPressで実装することで、手間のかかる複雑な項目を持つ研修や講座を簡単に更新できるようになりました。</p>
                          </div>
                        </div>
                      </div>
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>社会福祉法人（障害系）WordPressサイト</h3>
                          <div className="contents">
                            <p>知的障害者の支援施設を運営している社会福祉法人のWebサイトを構築しました。CreateJSというライブラリを使い、かつて使われていたFlashのようなアニメーションをトップページに実装しています。福祉施設らしい柔らかいイメージの表現と、管理画面上から更新できるシステム構築の両面で工夫しました。</p>
                          </div>
                        </div>
                      </div>
                      <div className="works works01">
                        <div className="icon">
                          <img src={ico_webpage} alt="" />
                        </div>
                        <div className="txt">
                          <h3>事業協同組合（福祉系）WordPressサイト</h3>
                          <div className="contents">
                            <p>民間企業や福祉施設などで構成された事業協同組合のWebサイトを制作しました。民間企業や福祉施設が共同で業務を受注し、障害のある方が働ける多様な職場をつくることを目的としています。民間企業と福祉施設を結びつけるハブサイトとして現在も運営が続いています。</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="value main-inner">
          <div className="value-inner">
            <p className="sub">MY VALUE</p>
            <h1 className="wow animated fadeInLeft">私が提供できる価値</h1>
            <div className="txt">
              <p>Web制作者としての技術力と、福祉業界で培った対人支援の経験を兼ね備えたエンジニアです。</p>
            </div>
            <div className="value-list">
              <div className="value wow animated slideInUp">
                <h3>13年の実務経験 × 体系的な再学習</h3>
                <p>WordPressを主体としたWeb制作とSEOに従事してきました。この経験を大切にしながら職業訓練でサーバーサイドの技術を学んでいます。実務で培った経験と、学び直しによる体系的な知識の両方を持つことが、私の技術力の土台です。</p>
              </div>
              <div className="value wow animated slideInUp">
                <h3>生成AIを実務に活用できる</h3>
                <p>学習期間と割り切り、ChatGPT・Gemini・Claude・Cursorの有料版を契約。試行錯誤しながら日常的に開発へ組み込んでいます。日々のAIの活用で身に付けた知識と経験は、AI駆動開発の現場において早期にお役に立てると思います。</p>
              </div>
              <div className="value wow animated slideInUp">
                <h3>多分野の知識で設計の引き出しを増やす</h3>
                <p>個人事業主を経験したことが金融・法律・会計・マーケティング・心理学など、幅広い分野に興味を持つきっかけとなりました。様々な分野の知識と経験があることで、ビジネス要件を素早く理解し、仕様検討の場でも初期からお力になれます。</p>
              </div>
              <div className="value wow animated slideInUp">
                <h3>福祉 × IT という希少軸</h3>
                <p>福祉施設での実務経験を持つエンジニアは、まだ多くありません。高齢者・障がい者・介護現場のリアルなニーズを肌で知っているからこそ、当事者に本当に届くプロダクトづくりに貢献できる。この掛け合わせが私ならではの強みです。</p>
              </div>
            </div>
          </div>
        </div>

        <div className="credentials main-inner">
          <div className="credentials-inner">
            <p className="sub">Skills & Credentials</p>
            <h1 className="wow animated fadeInLeft">幅広い資格と専門性</h1>
            <div className="txt">
              <p>IT・Webから金融・法律・福祉を含めた30以上の資格を保有。多種多様な専門性が顧客と自社の課題解決を支えます。</p>
            </div>
            <div className="credential-list">
              <div className="credential-item wow animated slideInUp">
                <h2>IT国家資格</h2>
                <ul>
                  <li>情報セキュリティスペシャリスト</li>
                  <li>応用情報技術者</li>
                  <li>情報セキュリティマネジメント</li>
                  <li>基本情報技術者</li>
                  <li>ITパスポート</li>
                </ul>
              </div>
              <div className="credential-item wow animated slideInUp">
                <h2>IT民間資格</h2>
                <ul>
                  <li>Java Gold SE17</li>
                  <li>AWS Certified Solutions Architect – Associate</li>
                  <li>AWS Certified AI Practitioner</li>
                  <li>AWS Certified Cloud Practitioner</li>
                  <li>G検定</li>
                  <li>生成AIパスポート</li>
                  <li>Salesforce認定Platformアドミニストレーター</li>
                  <li>Salesforce認定Platformアプリケーションビルダー</li>
                  <li>Salesforce認定Sales Cloudコンサルタント</li>
                  <li>Salesforce認定Agentforce スペシャリスト</li>
                </ul>
              </div>
              <div className="credential-item wow animated slideInUp">
                <h2>Web・マーケティング</h2>
                <ul>
                  <li>認定SEOコンサルタント</li>
                  <li>SEO検定1級</li>
                  <li>ウェブ解析士</li>
                  <li>HTML5プロフェッショナル認定試験 レベル2</li>
                  <li>Webクリエイター能力認定試験</li>
                  <li>ウェブライティング実務士</li>
                </ul>
              </div>
              <div className="credential-item wow animated slideInUp">
                <h2>ビジネス（金融・法律）</h2>
                <ul>
                  <li>日商簿記2級</li>
                  <li>ビジネス会計検定2級</li>
                  <li>2級ファイナンシャルプランニング技能士</li>
                  <li>AFP</li>
                  <li>ビジネス実務法務検定2級</li>
                  <li>年金アドバイザー3級</li>
                </ul>
              </div>
              <div className="credential-item wow animated slideInUp">
                <h2>福祉・ヒューマン</h2>
                <ul>
                  <li>社会福祉士（受験予定）</li>
                  <li>認定心理士（取得予定）</li>
                  <li>社会福祉主事任用資格</li>
                  <li>健康経営アドバイザー</li>
                  <li>両立支援コーディネーター</li>
                  <li>メンタルヘルスマネジメント検定Ⅱ種</li>
                  <li>心理学検定2級</li>
                  <li>カラーコーディネーター3級</li>
                </ul>
              </div>
              <div className="credential-item appendix wow animated slideInUp"></div>
            </div>
          </div>
        </div>
        <div className="skills main-inner">
          <div className="skills-inner">
            <p className="sub">Learning Strategy</p>
            <h1 className="wow animated fadeInLeft">技術の探索 × 技術の深化</h1>
            <div className="txt">
              <p>「両利きの経営」を学習戦略に応用。既存の強みを深めながら、新領域への挑戦を同時並行で進めてきました。</p>
            </div>
            <div className="skill-box">
              <div className="skill-box-inner">
                <div className="left wow animated fadeInLeft" data-wow-delay="0.5s">
                  <h3>技術の探索</h3>
                  <p>新しい技術や未経験の分野にも恐れず飛び込んで学ぶ。その積み重ねでこれからの現場で活かせる力を広げてきました。</p>
                  <ul>
                    <li>
                      Java Gold SE17<span>（サーバーサイド言語）</span>
                    </li>
                    <li>
                      AWS AIF / CLF / SAA<span>（Amazon Web Services）</span>
                    </li>
                    <li>
                      React + TypeScript<span>（フロントエンドフレームワーク）</span>
                    </li>
                    <li>
                      Laravel<span>（バックエンドフレームワーク）</span>
                    </li>
                    <li>
                      Nginx / Apache / AWS EC2<span>（Webサーバー構築）</span>
                    </li>
                    <li>
                      生成AI活用・AIエージェント活用<span>（ChatGPT・Gemini・Claude・Cursor Pro）</span>
                    </li>
                    <li>
                      社会福祉士<span>（ソーシャルワーク）</span>
                    </li>
                  </ul>
                </div>
                <div className="right wow animated fadeInRight" data-wow-delay="0.5s">
                  <h3>技術の深化</h3>
                  <p>13年の実務で培った経験を今も磨き続けています。現場で得たスキルを、より確かな技術力へと育ててきました。</p>
                  <ul>
                    <li>
                      HTML・CSS<span>（Sass・グリッドレイアウト・レスポンシブ対応）</span>
                    </li>
                    <li>
                      WordPress オリジナルテーマ開発<span>（ブロックエディタ対応）</span>
                    </li>
                    <li>
                      SEOからLLMO・AIOへ拡張<span>（検索エンジンとAI回答への露出設計）</span>
                    </li>
                    <li>
                      コンテンツ・情報アーキテクチャ設計<span>（サイト構造・導線）</span>
                    </li>
                    <li>
                      モダンPHPコーディング<span>（保守しやすく安全なコード）</span>
                    </li>
                    <li>
                      jQueryからVanilla JSへ<span>（ES2015+・DOM操作）</span>
                    </li>
                    <li>
                      Webライティング<span>（構成設計・編集・校正）</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-inner achivement">
          <div className="achivement-inner">
            <p className="sub">Achievement TIMELINE</p>
            <h1 className="wow animated fadeInLeft">2026 → 2027 達成の軌跡</h1>
            <div className="txt">
              <p>キチンと計画を立てて職業訓練をフル活用し、資格取得とポートフォリオ作成まで一気に駆け抜けました。（2027年3月時点の状態を想定しています）</p>
            </div>
            <div className="seasons">
              <div className="season-list">
                <div className="season">2026 3月</div>
                <div className="items">
                  <div className="item licence">G検定 合格</div>（※予習として短期間で合格）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 4月</div>
                <div className="items">
                  <div className="item activity">職業訓練開始</div>
                  <div className="item activity">Java学習開始</div>
                  <div className="item licence">Java Bronze 合格</div>
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 5月</div>
                <div className="items">
                  <div className="item licence fail">Java Silver SE17 不合格</div>（※着実な知識を身に付けるために、勉強方法を見直すきっかけになりました）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 6月</div>
                <div className="items">
                  <div className="item activity">AWS AIF学習開始</div>
                  <div className="item licence">Java Silver SE17 合格</div>（※ボーダーラインを大幅に上回る86点で合格）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 7月</div>
                <div className="items">
                  <div className="item activity">LLMO・AIO学習開始</div>
                  <div className="item activity">ポートフォリオ（WordPress）作成開始</div>
                  <div className="item licence">AWS AIF 合格</div>
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 8月</div>
                <div className="items">
                  <div className="item activity">React学習開始</div>
                  <div className="item activity">AWS CLF学習開始</div>
                  <div className="item activity">ポートフォリオ（React+TypeScript）作成開始</div>
                  <div className="item licence">AWS CLF 合格</div>
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 9月</div>
                <div className="items">
                  <div className="item activity">AWS SAA学習開始</div>
                  <div className="item activity">社会福祉士試験学習開始</div>
                  <div className="item licence">Java Gold SE17 合格</div>（※AWSの学習と並行しながら対策しました）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 10月</div>
                <div className="items">
                  <div className="item activity">Laravel学習開始</div>
                  <div className="item activity">ポートフォリオ（WordPress）完成</div>
                  <div className="item licence">AWS SAA 合格</div>（※AWS 3冠達成）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 11月</div>
                <div className="items">
                  {/* <div className="item activity">Spring Boot学習開始</div> */}
                  <div className="item activity">LinuC学習開始</div>
                  <div className="item activity">AWS SAP学習開始</div>
                  <div className="item activity">ポートフォリオ（Laravel＋React）作成開始</div>
                </div>
              </div>
              <div className="season-list">
                <div className="season">2026 12月</div>
                <div className="items">
                  <div className="item activity">ポートフォリオ（React+TypeScript）完成予定</div>
                  {/* <div className="item activity">ポートフォリオ（Java＋Spring Boot）作成開始</div> */}
                </div>
              </div>
              <div className="season-list">
                <div className="season">2027 1月</div>
                <div className="items">
                  <div className="item activity">ポートフォリオ（Laravel＋React）完成予定</div>
                  {/* <div className="item activity">ポートフォリオ（Java＋Spring Boot）完成</div> */}
                </div>
              </div>
              <div className="season-list">
                <div className="season">2027 2月</div>
                <div className="items">
                  <div className="item activity">社会福祉士国家試験</div>（※職業訓練と並行して学習を進めました）
                </div>
              </div>
              <div className="season-list">
                <div className="season">2027 3月</div>
                <div className="items">
                  <div className="item activity">職業訓練修了</div>
                  <div className="item activity">放送大学 心理と教育コース卒業</div>
                  <div className="item licence">社会福祉士 合格</div>
                  <div className="item licence">心理学検定1級 合格</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ai main-inner">
          <div className="ai-inner">
            <p className="sub">AI APPROACH</p>
            <h1 className="wow animated fadeInLeft">生成AIとの向き合い方</h1>
            <div className="txt">
              <p>AIエージェントの最新情報をキャッチアップしながら、各種モデルを使い分けてAI活用を実践しています。</p>
            </div>
            <div className="ailist">
              <div className="ailist-inner">
                <div className="ai-item cursor wow animated slideInUp">
                  <div className="head">
                    <h2>Cursor</h2>
                    <div className="tags">
                      <span>有料契約</span>
                    </div>
                  </div>
                  <div className="contents">
                    <p>Claude CodeやCodexの登場前から愛用しています。「AIの使えるVS Code」という感覚で導入しましたが、Cursorは本当に頼りになります。有料のPro版を使えば、各種モデルの最新版を切り替えながら活用可能。今年になってAIエージェントモードも使えるようになり、エージェントモードも実務で活用しています。</p>
                    <div className="tags">
                      <span className="tag">コード生成</span>
                      <span className="tag">コード分析</span>
                      <span className="tag">コード解説</span>
                      <span className="tag">コード改善</span>
                    </div>
                  </div>
                </div>
                <div className="ai-item chatgpt wow animated slideInUp">
                  <div className="head">
                    <h2>ChatGPT</h2>
                    <div className="tags">
                      <span>有料契約</span>
                    </div>
                  </div>
                  <div className="contents">
                    <p>技術学習やエラー解決、文章構成の相談など、幅広い用途で活用しやすいAIです。特に、Java・React・Laravel・SQLなどの新分野の学習の方向性や目標の整理に役立ちました。回答をそのまま使うのではなく、自分で検証しながら理解を深めるための壁打ち相手として活用しています。</p>
                    <div className="tags">
                      <span className="tag">テキスト生成</span>
                      <span className="tag">画像生成</span>
                      <span className="tag">壁打ち</span>
                      <span className="tag">リサーチ</span>
                      <span className="tag">マルチモーダル</span>
                    </div>
                  </div>
                </div>
                <div className="ai-item claude wow animated slideInUp">
                  <div className="head">
                    <h2>Claude</h2>
                    <div className="tags">
                      <span>有料契約</span>
                    </div>
                  </div>
                  <div className="contents">
                    <p>長文の読解や文章の整理、論理構成の確認に強みがあるAIとして活用しています。技術記事、README、ポートフォリオ文面など、読みやすさや説得力が求められる文章の改善に向いています。単なる文章生成ではなく、自分の考えを整理し、相手に伝わる表現へ磨き込むための編集パートナーとして位置づけています。</p>
                    <div className="tags">
                      <span className="tag">テキスト生成</span>
                      <span className="tag">コード生成</span>
                      <span className="tag">壁打ち</span>
                      <span className="tag">リサーチ</span>
                      <span className="tag">マルチモーダル</span>
                    </div>
                  </div>
                </div>
                <div className="ai-item gemini wow animated slideInUp">
                  <div className="head">
                    <h2>Gemini</h2>
                    <div className="tags">
                      <span>有料契約</span>
                    </div>
                  </div>
                  <div className="contents">
                    <p>Googleサービスとの親和性や情報整理のしやすさが強みだと感じています。調べもの、文章の要約、比較検討、アイデア出しなどで使いやすく、学習内容を俯瞰して整理したい場面に向いています。今年からNotebook LMとの連携ができ更に便利なツールに進化。特に、技術選定や複数の選択肢を比較するときに、視点を広げるための補助ツールとして活用しています。</p>
                    <div className="tags">
                      <span className="tag">テキスト生成</span>
                      <span className="tag">画像生成</span>
                      <span className="tag">壁打ち</span>
                      <span className="tag">情報整理</span>
                      <span className="tag">リサーチ</span>
                      <span className="tag">マルチモーダル</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="appendix wow animated slideInUp">
              <div className="appendix-inner">
                <div className="img">
                  <a href="https://ojisan-ai.jp" target="_blank">
                    <img src={ojisanai_eyecatch} alt="" />
                  </a>
                </div>
                <div className="txt">
                  <div className="txt-inner">
                    <strong>～キラキラしていないAI活用術～</strong>
                    <h3 className="title">
                      <a href="https://ojisan-ai.jp" target="_blank">
                        『おじさんAI』
                      </a>{" "}
                      を運営しています。
                    </h3>
                    <p>AIが得意じゃない人のための情報発信サイトです。メディア構築・リサーチ・構成案作成・記事執筆・SEO・LLMO・AIO・各種メンテナンスなど、すべて自分で行っています。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="thanks main-inner">
          <div className="thanks-inner">
            <div className="center">
              <h1>
                Thank you<span className="dot">.</span>
              </h1>
              <div className="txt">
                <p>
                  最後までご覧いただき、ありがとうございます。
                  <br />
                  「福祉 × IT」 という視点で、 テクノロジーの力を必要な人々に届ける
                  <br />
                  エンジニアを目指しています。 <br />
                  ぜひ、一緒に働く機会をいただけたら嬉しいです。
                </p>
              </div>
              <div className="contact">
                <div className="contact-inner">
                  <div className="item">
                    <a href="https://zenn.dev/corekaraweb" target="_blank">
                      Zenn
                    </a>
                  </div>
                  <div className="item">
                    <a href="https://qiita.com/corekaraweb" target="_blank">
                      Qiita
                    </a>
                  </div>
                  <div className="item">
                    <a className="mailtoui" href="mailto:jugedred@gmail.com">
                      Mail
                    </a>
                  </div>
                  <div className="item">
                    <a href="https://github.com/corekaraweb" target="_blank">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
              <p className="copy">© 2027 — 村上英輝 / Hideki Murakami（Welfare × IT Engineer）</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
