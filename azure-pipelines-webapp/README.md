# Azure Pipelines CI Practice Web App

Azure PipelinesのCIを練習するための、外部依存関係のない小さなNode.js Webアプリです。

## できること

- `/` : Webページを表示
- `/api/message` : JSONメッセージを返す
- `/health` : ヘルスチェック用JSONを返す
- `npm test` : Node.js標準のテストランナーで3件のテストを実行
- `azure-pipelines.yml` : `main` へのpushでテストを実行し、`webapp` 成果物を発行

## ローカルで動かす

Node.js 20以上が必要です。

```bash
node --version
npm test
npm start
```

起動後、ブラウザで `http://localhost:3000` を開きます。停止するときはターミナルで `Ctrl+C` を押します。

## Azure Reposへ入れる

既存の講座用ファイルや `azure-pipelines.yml` と混ざらないよう、Azure DevOpsの同じプロジェクト内に `azure-pipelines-webapp` という新しいGitリポジトリを作るのがおすすめです。

1. Azure DevOpsで **Repos > Files** を開く
2. リポジトリ名のドロップダウンから **New repository** を選ぶ
3. 名前を `azure-pipelines-webapp` にして作成する
4. 表示されたClone URLを使って、Macへクローンする

```bash
git clone <Clone URL>
cd azure-pipelines-webapp
```

5. ZIPを展開し、`azure-pipelines-webapp` フォルダの中身を、クローンしたフォルダの直下へコピーする
6. 次のコマンドでコミットしてpushする

```bash
git status
git add .
git commit -m "Add Azure Pipelines CI practice web app"
git push -u origin main
```

クローン直後の既定ブランチ名が `master` の場合は、最後を `git push -u origin master` にし、`azure-pipelines.yml` の `trigger` にある `main` も `master` へ変更してください。

## Azure Pipelinesを作成する

1. Azure DevOpsで **Pipelines > Pipelines** を開く
2. **New pipeline** を選ぶ
3. **Azure Repos Git** を選ぶ
4. `azure-pipelines-webapp` リポジトリを選ぶ
5. **Existing Azure Pipelines YAML file** を選ぶ
6. Pathに `/azure-pipelines.yml` を指定する
7. **Run** を押す

成功すると、テスト結果と `webapp` という名前の成果物を確認できます。

## PRでCIを必須にする

Azure Reposでは、PR作成時のビルド検証をブランチポリシーで設定します。

1. **Repos > Branches** を開く
2. `main` のメニューから **Branch policies** を開く
3. **Build validation** で作成したパイプラインを追加する
4. Triggerを自動、Requirementを必須にする

これで、PRのCIが成功しないと `main` へマージできなくなります。

## わざと失敗させて確認する

CIの働きを見るには、テストが期待する文字列を一時的に変更してpushしてみてください。パイプラインが失敗し、成果物が発行されないことを確認できます。確認後は元に戻して再度pushします。
