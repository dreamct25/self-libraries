// 自動化打包成 npm package

import shell from 'shelljs'
import path from 'path'

/** 使用專案的 package.json 內容 */
import packageJSON from '../package.json' with { type: "json" }

const platform = {
  [process.platform]: undefined,
  win32: { openCmd: 'start' },
  darwin: { openCmd: 'open' }
}[process.platform]

try {

  if(!platform) throw new Error('Not support plaform, please check support platform .')

  /** 該專案根目錄 */
  const rootPath = import.meta.dirname.replace('script', '')

  /** 最後輸出資料匣 */
  const outputDirName = "build"

  /**
   * - Vite 輸出包資料匣
   * build.rollupOptions.output.dir 中設定
   *
   * - Typescript 輸出 *.d.ts
   * 資料匣名在 tsconfig.json 的 compilerOptions.declarationDir 中設定
   * */
  const outputPackDirName = "dist"

  /** 產出後開啟打包完成資料匣 */
  const outputDirPath = path.join(rootPath, outputDirName)

  /** 確認最後輸出資料匣是否存在 */
  const isOutputFolderExists = shell.test('-d', outputDirPath)

  /** npm pack 後會產出的檔名 */
  const outputLibFileName = `${packageJSON.name}-${packageJSON.version}.tgz`

  console.log('\r')

  // 確認 build 資料匣是否存在
  if(isOutputFolderExists) {
    shell.rm('-rf', outputDirPath)
    shell.mkdir(outputDirPath)
  } else {
    shell.mkdir(outputDirPath)
  }

  // 打包成 npm package
  shell.mkdir(path.join(outputDirPath, 'pack'))

  shell.cp('-r',
    path.join(rootPath, 'dist'),
    path.join(outputDirPath, 'pack', outputPackDirName)
  )

  shell.cp('-r', path.join(rootPath, 'package.json'), path.join(outputDirPath, 'pack'))

  shell.cd(path.join(outputDirPath))

  shell.exec('npm pack ./pack')

  shell.exec(`${platform.openCmd} ${outputDirPath}`)

  console.log(`\n\x1b[1;96m${packageJSON.name} library has compressed done !\x1b[0;37m`)
  console.log(`\n\x1b[1;96m${packageJSON.name} library release version ${packageJSON.version} .\x1b[0;37m`)
  console.log(`\n\x1b[1;96mOutput file dest at ${outputDirName}/${outputLibFileName} .\x1b[0;37m`)

} catch(err) {
  console.log(`\n\x1b[1;31mBuild faild ! Reason : ${err?.message || err} .\x1b[0;37m`)
}