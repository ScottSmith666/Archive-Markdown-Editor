FROM ubuntu:20.04

ENV DEBIAN_FRONTEND=noninteractive

# 接收代理（wget 会读这两个环境变量）
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY

# 更新软件源并安装构建所用工具
RUN echo "Acquire::http::Proxy \"${HTTP_PROXY}\";" > /etc/apt/apt.conf.d/95proxy && \
    echo "Acquire::https::Proxy \"${HTTPS_PROXY}\";" >> /etc/apt/apt.conf.d/95proxy && \
    apt-get update && apt-get install -y --no-install-recommends \
      wget xz-utils ca-certificates vim curl build-essential cmake \
      python3 python3-dev python3-pip python3-setuptools python3-distutils \
      g++-10 \
    && rm -f /etc/apt/apt.conf.d/95proxy \
    && rm -rf /var/lib/apt/lists/*

# 将默认的 g++ 和 gcc 指向 10 版本
RUN update-alternatives --install /usr/bin/g++ g++ /usr/bin/g++-10 100 \
  && update-alternatives --install /usr/bin/gcc gcc /usr/bin/gcc-10 100

ARG NODE_VERSION=22.23.5

RUN set -eux; \
    case "$(uname -m)" in \
      x86_64)  NODE_ARCH=x64 ;; \
      aarch64) NODE_ARCH=arm64 ;; \
      *) echo "Unsupported arch: $(uname -m)" >&2; exit 1 ;; \
    esac; \
    URL="https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-${NODE_ARCH}.tar.xz"; \
    echo "Downloading $URL"; \
    wget -q "$URL" -O /tmp/node.tar.xz; \
    tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1; \
    rm /tmp/node.tar.xz; \
    node -v; npm -v; which node

# 3. 设置工作目录并复制项目文件
WORKDIR /app
COPY . .

# 4. 安装依赖并构建
ENV HTTP_PROXY=$HTTP_PROXY \
    HTTPS_PROXY=$HTTPS_PROXY \
    NO_PROXY=$NO_PROXY \
    ELECTRON_GET_USE_PROXY=true \
    PYTHON=/usr/bin/python3

RUN cat /etc/hosts
RUN npm install
RUN node ./utils/clear.mjs
RUN node ./utils/compile.mjs
